// App.tsx

import React, { useState, useEffect } from "react";
import { supabase } from "./services/supabaseClient"; // Make sure you have created this file
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import AiChat from "./components/AiChat";
import Resources from "./components/Resources";
import Booking from "./components/Booking";
import Forum from "./components/Forum";
import UserProfile from "./components/UserProfile";
import Assessments from "./components/Assessments";
import CounselorProfile from "./components/CounselorProfile";
import Dass21Assessment from "./components/Dass21Assessment";
import Dass21Result from "./components/Dass21Result";
import LoginPage from "./components/LoginPage";
import ManageCounselors from "./components/ManageCounselors";
import BookingConfirmationModal from "./components/BookingConfirmationModal";
import CounselorLoginPage from "./components/Counselor/CounselorLoginPage";
import CounselorDashboard from "./components/Counselor/CounselorDashboard";
import {
  Page,
  Counselor,
  Dass21Scores,
  ForumPost,
  ForumReply,
  User,
  Theme,
  Resource, // Add Resource type import
} from "./types";
import Header from "./components/Header";
import { DASS21_QUESTIONS, DASS21_SCORING } from "./constants";

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentCounselor, setCurrentCounselor] = useState<Counselor | null>(null);

  const [authFlowState, setAuthFlowState] = useState<"student" | "counselor">("student");
  const [studentAuthMode, setStudentAuthMode] = useState<"login" | "create">("login");
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [tempAuthData, setTempAuthData] = useState<{ email: string; password_hash: string } | null>(null);
  

  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const [counselors, setCounselors] = useState<Counselor[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [selectedCounselor, setSelectedCounselor] = useState<Counselor | null>(null);
  const [dass21Scores, setDass21Scores] = useState<Dass21Scores | null>(null);
  const [initialChatPrompt, setInitialChatPrompt] = useState<string | null>(null);
  const [bookingConfirmation, setBookingConfirmation] = useState<Counselor | null>(null);
  const [forumPosts, setForumPosts] = useState<ForumPost[]>([]);
  const [theme, setTheme] = useState<Theme>("light");

  // Session management
  useEffect(() => {
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: profile } = await supabase
            .from('profiles')
            .select('user_id_text, email')
            .eq('id', session.user.id)
            .single();
        if (profile) {
            setCurrentUser({ id: profile.user_id_text, emailOrPhone: profile.email, passwordHash: '' });
        }
      }
    };
    getInitialSession();

    // The listener handles sign-outs.
    const { data: authListener } = supabase.auth.onAuthStateChange((event, _session) => {
        if (event === 'SIGNED_OUT') {
            setCurrentUser(null);
            setAuthFlowState("student-login");
        }
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);
  // Fetch initial data from Supabase
  useEffect(() => {
    const fetchData = async () => {
        // Fetch Counselors
        const { data: counselorsData, error: counselorsError } = await supabase.from('counselors').select('*');
        if (counselorsError) console.error("Error fetching counselors:", counselorsError.message);
        else setCounselors(counselorsData || []);

        // Fetch Resources
        const { data: resourcesData, error: resourcesError } = await supabase.from('resources').select('*');
        if (resourcesError) console.error("Error fetching resources:", resourcesError.message);
        else setResources(resourcesData || []);

        // Fetch Forum Posts and their replies
        const { data: postsData, error: postsError } = await supabase.from('forum_posts').select('*, replies:forum_replies(*)');
        if (postsError) console.error("Error fetching forum posts:", postsError.message);
        else setForumPosts(postsData as ForumPost[] || []);
    };
    if (currentUser) {
        fetchData();
    }
  }, [currentUser]);


  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev: string) => (prev === "light" ? "dark" : "light"));


  // --- Authentication Handlers ---
  //------Student Authentication--------
  const handleLogin = async (userId: string, password: string): Promise<string | void> => {
    // The `LoginPage` will handle the try...catch block.
    // This function will throw an error on failure.
    const { data: loginData, error: invokeError } = await supabase.functions.invoke('login-with-userid', {
        body: { userId, password },
    });

    if (invokeError) throw new Error(`Authentication error: ${invokeError.message}`);
    if (loginData.error) throw new Error(loginData.error.message || "Invalid credentials provided.");
    if (!loginData.session || !loginData.user) throw new Error("Login failed: Could not retrieve a valid session.");

    // Set the session for the Supabase client
    const { error: sessionError } = await supabase.auth.setSession({
        access_token: loginData.session.access_token,
        refresh_token: loginData.session.refresh_token,
    });

    if (sessionError) throw new Error(`Failed to apply session: ${sessionError.message}`);
    
    // --- THE CRITICAL FIX ---
    // After a successful login, we must immediately fetch the user's profile
    // and update the application's central state. This is what removes the LoginPage.
    const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('user_id_text, email')
        .eq('id', loginData.user.id)
        .single();
    
    if (profileError) throw new Error(`Could not fetch your user profile: ${profileError.message}`);
    if (!profile) throw new Error("Your user profile was not found. Please contact support.");

    // This state update triggers the re-render to the main application view.
    setCurrentUser({ id: profile.user_id_text, emailOrPhone: profile.email, passwordHash: '' });
  };

  const handleCreateAccount = async (phone: string): Promise<string | void> => {
    const { data, error } = await supabase.functions.invoke('create-custom-user', {
        body: { phone }, // Pass the phone number to the Edge Function
    });

    if (error) return error.message;
    if (data.error) return data.error.message;

    setAuthMessage(data.message);
    setAuthFlowState("login");
  };

  /*const handleOtpVerification = async (email: string, token: string): Promise<string | void> => {
    const { error } = await supabase.auth.verifyOtp({ email, token, type: 'signup' });
    if (error) return error.message;
    setAuthFlowState("login");
    setAuthMessage("Account verified successfully! Please log in.");
  };*/

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
    setCurrentCounselor(null);
    setCurrentPage("dashboard");
  };
  //------Counselor Authentication--------
  // --- NEW COUNSELOR AUTH HANDLER ---
  const handleCounselorLogin = async (email: string, password: string): Promise<string | void> => {
    // Check counselor credentials against the database
    const { data: account, error } = await supabase
      .from('counselor_accounts')
      .select('*, counselor:counselors(*)')
      .eq('email', email)
      .single();
    
    if (error || !account) {
      return "Invalid email or password.";
    }

    // In a real app, you would compare a hashed password.
    if (account.password_hash !== password) {
      return "Invalid email or password.";
    }
    
    setCurrentCounselor(account.counselor);
  };

  const handleCounselorLogout = () => {
    setCurrentCounselor(null);
    setAuthFlowState("student-login");
  };
  // --- Data Mutation Handlers ---
  const handleDass21Complete = async (answers: number[]) => {
    if(!currentUser) return;
    // ... (Your existing scoring logic)
    // ... (This logic is correct and does not need to change)
    let depressionScore = 0, anxietyScore = 0, stressScore = 0;
    DASS21_QUESTIONS.forEach((q, i) => {
        if(answers[i] === -1) return;
        if(q.scale === 'D') depressionScore += answers[i];
        if(q.scale === 'A') anxietyScore += answers[i];
        if(q.scale === 'S') stressScore += answers[i];
    });
    depressionScore *= 2; anxietyScore *= 2; stressScore *= 2;
    const getSeverity = (scale: 'depression'|'anxiety'|'stress', score: number) => {
        const t = DASS21_SCORING[scale];
        if (score <= t.normal) return "Normal"; if (score <= t.mild) return "Mild";
        if (score <= t.moderate) return "Moderate"; if (score <= t.severe) return "Severe";
        return "Extremely Severe";
    };
    const results: Dass21Scores = {
        depression: { score: depressionScore, severity: getSeverity("depression", depressionScore) },
        anxiety: { score: anxietyScore, severity: getSeverity("anxiety", anxietyScore) },
        stress: { score: stressScore, severity: getSeverity("stress", stressScore) },
    };
    // Save to Supabase
    const { error } = await supabase.from('dass21_assessments').insert({
        user_id: currentUser.id,
        depression_score: results.depression.score,
        depression_severity: results.depression.severity,
        anxiety_score: results.anxiety.score,
        anxiety_severity: results.anxiety.severity,
        stress_score: results.stress.score,
        stress_severity: results.stress.severity,
    });
    if (error) console.error("Error saving assessment:", error.message);

    setDass21Scores(results);
    setCurrentPage("dass-21-result");
  };

  // --- UPDATED BOOKING HANDLER ---
  const handleBookSession = async (counselor: Counselor) => {
    if (!currentUser) return;
    const { error } = await supabase.from('bookings').insert({
      user_id: currentUser.id, // Assuming currentUser.id is the UUID
      counselor_id: counselor.id,
      status: 'requested', // Explicitly set status
    });
    if (error) {
      alert(`Error booking session: ${error.message}`);
    } else {
      setBookingConfirmation(counselor);
    }
  };

  const handleAddNewPost = async (title: string, content: string) => {
    if (!currentUser) return;
    const { data, error } = await supabase.from('forum_posts').insert({
        author_id: currentUser.id,
        title,
        content
    }).select().single();
    if (error) console.error("Error adding post:", error.message);
    else if (data) setForumPosts((prev: any) => [{ ...data, replies: [] }, ...prev]);
  };

  const handleAddNewReply = async (postId: number, content: string) => {
      if (!currentUser) return;
      const { data, error } = await supabase.from('forum_replies').insert({
          post_id: postId,
          author_id: currentUser.id,
          content
      }).select().single();

      if (error) console.error("Error adding reply:", error.message);
      else if (data) {
          setForumPosts((prev: any[]) => prev.map((post: { id: number; replies: any; }) => 
              post.id === postId ? { ...post, replies: [...post.replies, data] } : post
          ));
      }
  };
  
  // Other handlers that remain mostly the same
  const handleSelectCounselor = (counselor: Counselor) => {
    setSelectedCounselor(counselor);
    setCurrentPage("counselor-profile");
  };

  const handleChatStart = () => {
    setDass21Scores(null);
    setInitialChatPrompt(null);
  };
  
  const handleStartChatWithPrompt = (prompt: string) => {
    setInitialChatPrompt(prompt);
    setCurrentPage("ai-chat");
  };

  // --- Render Logic ---
  //----Student/User----
  if (currentCounselor) {
    return <CounselorDashboard counselor={currentCounselor} onLogout={handleCounselorLogout} />;
  }
  if (!currentUser) {
    // Note: You will need to update LoginPage and OTPVerification to handle email instead of a custom User ID.
    if (authFlowState === "counselor") {
      return (
        <CounselorLoginPage 
          onLogin={handleCounselorLogin} 
          onSwitchToStudentLogin={() => setAuthFlowState("student")}
        />
      );
    }
    
    return (
      <LoginPage
        authFlowState={authFlowState==='student-create'?'create':'login'}
        setAuthFlowState={(screen: string) => setAuthFlowState(screen === 'create' ? 'student-create' : 'student-login')}
        onLogin={handleLogin}
        onCreateAccount={handleCreateAccount}
        authMessage={authMessage}
        setAuthMessage={setAuthMessage}
        onSwitchToCounselorLogin={() => setAuthFlowState("counselor-login")}
      />
    );
  }
  // If a student is logged in, render the main application.
  const renderContent = () => {
    // This switch statement remains largely the same
    // Just ensure props are passed correctly
    switch (currentPage) {
        case "dashboard": return <Dashboard setActivePage={setCurrentPage} currentUser={currentUser} />;
        case "ai-chat": return <AiChat dass21Scores={dass21Scores} initialPrompt={initialChatPrompt} onChatStart={handleChatStart} setCurrentPage={setCurrentPage} />;
        case "resources": return <Resources resources={resources}/>; // You need to pass the fetched resources
        case "booking": return <Booking counselors={counselors} onSelectCounselor={handleSelectCounselor} onBookSession={handleBookSession} />;
        case "forum": return <Forum posts={forumPosts} currentUser={currentUser} onAddPost={handleAddNewPost} onAddReply={handleAddNewReply} />;
        case "profile": return <UserProfile currentUser={currentUser} />;
        case "assessments": return <Assessments setActivePage={setCurrentPage} onStartChat={handleStartChatWithPrompt} />;
        case "counselor-profile": 
            return selectedCounselor 
                ? <CounselorProfile counselor={selectedCounselor} onBack={() => setCurrentPage("booking")} onBookSession={handleBookSession} /> 
                : <Booking counselors={counselors} onSelectCounselor={(c: any) => { setSelectedCounselor(c); setCurrentPage("counselor-profile"); }} onBookSession={handleBookSession} />;
        case "dass-21-assessment": return <Dass21Assessment onSubmit={handleDass21Complete} />;
        case "dass-21-result": 
            return dass21Scores 
                ? <Dass21Result scores={dass21Scores} onDone={() => setCurrentPage("ai-chat")} /> 
                : <Assessments setActivePage={setCurrentPage} onStartChat={(p: any) => { setInitialChatPrompt(p); setCurrentPage("ai-chat"); }} />;
        // The ManageCounselors component would need admin-level permissions, not covered here
        default: return <Dashboard setActivePage={setCurrentPage} currentUser={currentUser} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-900 font-sans transition-colors">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} onLogout={handleLogout} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} theme={theme} onToggleTheme={toggleTheme}/>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-100 dark:bg-slate-900 p-4 sm:p-6 lg:p-8 transition-colors">
          {renderContent()}
        </main>
      </div>
      {bookingConfirmation && (
        <BookingConfirmationModal
          counselor={bookingConfirmation}
          onClose={() => setBookingConfirmation(null)}
        />
      )}
    </div>
  );
};

export default App;