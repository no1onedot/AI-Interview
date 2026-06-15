import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import LenisScroll from "./components/Lenis"
import AskAi from "./pages/AskAi"
import { FaqSection } from "./sections/FaqSection"
import History from "./pages/History"
import FAQ from "./pages/FAQ"
import Login from "./pages/Login"
import ScrollToTop from "./components/ScrollToTop"
import AiInterview from "./pages/AiInterview"
import InterviewResult from "./pages/InterviewResult"

export default function App() {
    return (
        <>
            <Navbar />
            <LenisScroll />
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/ask-ai" element={<AskAi />} />
                <Route path="/history" element={<History />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path='/login' element={<Login />} />
                <Route path="/interview-ai" element={<AiInterview />} />
                <Route
                    path="/interview/result/:sessionId"
                    element={<InterviewResult />}
                />
            </Routes>
            <Footer />
        </>
    )
}