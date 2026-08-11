import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Builder from "./pages/Builder";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import PortfolioView from "./pages/PortfolioView";
import Navbar from "./component/Navbar";
import MyPortfolios from "./pages/Myportfolios";
import MainLayout from "./pages/MainLayout";
import Modern from "./pages/Modern";
import Professional from "./pages/Professional";
import Actions from "./pages/Actions";
import AccountSet from "./pages/Accountset";
import Subscription from "./pages/Subscription";
import TemplateSelector from "./pages/TemplateSelector";
import Resume from "./pages/Resume";
import ResumeStudio from "./pages/ResumeStudio";
import AtsStart from "./pages/AtsStart";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/builder" element={<Builder/>}/>    
        <Route path="/builder/:id" element={<Builder/>}/> 
        <Route path="/register" element={<Register/>}/>
        <Route path="/dashboard" element={
          <MainLayout>
            <Dashboard/>
          </MainLayout>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/portfolio/:username/:slug" element={<PortfolioView/>}/>
        <Route path="/portfolio/:slug" element={<PortfolioView/>}/>
        <Route path="/my-portfolios" element={
          <MainLayout>
            <MyPortfolios/>
          </MainLayout>}/>
        <Route path="/mainlayout" element={<MainLayout/>}/>
        <Route path="/modern" element={
          <MainLayout>
            <Modern/>
          </MainLayout>}/>
        <Route path="/professional" element={
          <MainLayout>
            <Professional/>
          </MainLayout>}/>
        <Route path="/settings" element={
          <MainLayout>
            <Actions/>
          </MainLayout>}/>
        
        <Route path="/subscription" element={
          <MainLayout>
            <Subscription/>
          </MainLayout>}/>
        <Route path="/select-template" element={
          <MainLayout>
            <TemplateSelector/>
          </MainLayout>}/>
        <Route path="/resume" element={
          <MainLayout>
            <Resume/>
          </MainLayout>
        }/>
        <Route path="/resume/edit/:id" element={<ResumeStudio/>}/>
        <Route path="/atsStart" element={
          <MainLayout>
            <AtsStart/>
          </MainLayout>
        }/>
      </Routes>
    </Router>
  )
}
export default App;