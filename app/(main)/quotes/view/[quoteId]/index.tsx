import Header from "@/components/layout/Header"; 
// We are importing FloatingChatWidget because that is the main component in your folder
import FloatingChatWidget from "../components/FloatingChatWidget"; 

export default function HomePage() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <Header /> 

      <main className="p-8">
          <h1>Welcome to Qualicom Dashboard</h1>
          <p>This is the main content area of your application.</p>
      </main>

      {/* This renders your chatbot widget onto the page */}
      <FloatingChatWidget /> 

    </div>
  );
}