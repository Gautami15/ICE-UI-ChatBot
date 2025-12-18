// pages/index.tsx
import Header from "@/components/layout/Header"; 
// The useState and toggleChatbot function are removed
// because the Header now handles opening the chat in a new window.

export default function HomePage() {
  
  // The state and toggle function for the iframe are removed:
  // const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  // const toggleChatbot = () => { setIsChatbotOpen((prev) => !prev); };

  return (
    <div>
      {/* The Header component no longer needs the onLogoClick prop 
          because it handles the window opening internally.
      */}
      <Header /> 

      {/* The entire Chatbot iframe block is removed 
          as it is no longer needed.
      */}
      
      {/* Add the main content of your homepage here */}
      <main className="p-8">
          <h1>Welcome to Qualicom Dashboard</h1>
          <p>This is the main content area of your application.</p>
      </main>

    </div>
  );
}