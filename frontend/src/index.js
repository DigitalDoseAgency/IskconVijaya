import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "./context/AuthContext";
import { DonationProvider } from "./context/DonationContext";
import "./index.css";

import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Founder from "./Pages/Founder/Founder";
import Philosophy from "./Pages/Philosophy/Philosophy";
import Mission from "./Pages/Mission/Mission";
import MoreAbout from "./Pages/MoreAbout/MoreAbout";
import NityaSeva from "./Pages/NityaSeva/NityaSeva";
import Arti from "./Pages/Temple/Arti/Arti";
import SaturdaySatsang from "./Pages/Temple/SaturdaySatsang/SaturdaySatsang";
import SundayFeast from "./Pages/Temple/SundayFeast/SundayFeast";
import MathuraVrindavan from "./Pages/MathuraVrindavan/MathuraVrindavan";
import LifeMembership from "./Pages/LifeTimeMembership/lifeMembershipPage";
import GauSeva from "./Pages/GauSeva/GauSeva";
import DiwaliDonation from "./Pages/DiwaliDonation/DiwaliDonation.jsx";

import GitaDaan from "./Pages/Gita-Daan/GitaDaan.jsx";

import FoodForLife from "./Pages/FoodForLife/FoodForLife";
import BhaktiVriksha from "./Pages/OurProgram/BhaktiVriskha/BhaktiVriksha";
import YouthSeminar from "./Pages/OurProgram/YouthSeminar/YouthSeminar";
import GitaForYou from "./Pages/OurProgram/GitaForYou/GitaForYou";
import GopalaFunSchool from "./Pages/OurProgram/GopalaForSchool/GopalaFunSchool";
import Counselling from "./Pages/OurProgram/Counselling/Counselling";
// import CorporateProgrammes from "./Pages/OurProgram/CorporateProgrammes/Program";
import SocialWork from "./Pages/OurProgram/Social Work/SocialWork";
import PoliciesUsage from "./Components/Footer/PoliciesUsage";
import PolicyDetail from "./Components/Footer/PolicyDetail";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import KirtanBookingPage from "./Pages/samskara/bookAKirtan/KirtanBookingPage";
import BookYagna from "./Pages/samskara/BookYagna/BookYagna";
import Fastival from "./Components/Fastival/Fastival";
import FormPage from "./Components/Fastival/FormPage";
import Courses from "./Components/Courses/Courses";
import HowToReach from "./Pages/How to Reach/HowToReach";
import QuickDonate from "./Components/NewQuickDon/QuickDonate";
// import QuickDonate from "./Components/Quick Donate/QuickDonate.jsx";
import DonationTable from "./Components/DonationTable/DonationTable";
import VaikuntaEkadashi from "./Pages/Vaikunta Ekadashi/VaikuntaEkadashi";
// import DonationForm from "./Pages/Vaikunta Ekadashi/DonateForm";
import WhatsAppScroll from "./Components/whatsAppScroll/WhatsappScroll";
import MahaKumbhMela from "./Pages/MahaKumbhMela/MahaKumbhMela";
import DonationTemp from "./Pages/Donation-temp/DonationTemp";
// import Gita4You from "./Pages/Gita4You/Gita4You";
import AnvIskcon from "./Pages/23ANV/ANVIscon";
import BhaktiShashtri from "./Pages/BhaktiShashtri/BhaktiShashtri";
import Gita4YouRegistration from "./Pages/Gita4You/Gita4YouRegistration";
import GauraPurnima from "./Pages/GuruPurnima/GauraPurnima";
import JointheFamily from "./Pages/JoinTheFamily/JointheFamily";
import CorporateProgram2 from "./Pages/CorporateProgram2/CorporateProgram2";
import RamNavami from "./Pages/RamNavami/Ramnavami";
import Gallery from "./Pages/Gallery/Gallery.jsx";
import StepsToBhakti from "./Pages/StepsToBhakti/stepstoBhakti.jsx";
import BottomNavigation from "./Components/BottomNavigation/BottomNavigation";
// import BackgroundMusic from './Components/Bgmusic/backgroundMusic.jsx'
import ChandanYatra from "./Pages/Chandan Yatra/ChandanYatra.jsx";
import Narasimha from "./Pages/NarasimhaChaturdashi/Narasimha.jsx";
// import VisiterCounter from './Components/visiterCounter/visiterCounter'

//bogs
import SignificanceOfNarasimha from "./Pages/Blogs/SignificanceOfNarasimha/SignificanceOfNarasimha.jsx";
import NityaSevaBlog from "./Pages/Blogs/NityaSevaBlog/NityaSevaBlog.jsx";
import EkadashiImportance from "./Pages/Blogs/EkadashiImportance/EkadashiImportance.jsx";
import Blogs from "./Pages/Blogs/Blogs.jsx";
import AdminLogin from "./Pages/AdminLogin.jsx";
import RathYatra from "./Pages/Rath Yatra/RathYatra.jsx";
import SriKrishnaJanmashtami from "./Pages/Blogs/Janmashtami/Janmashtami.jsx";
import SriJagannathRathYatra from "./Pages/Blogs/SriJagannathRathYatra/SriJagannathRathYatra.jsx";
import RathYatraPage from "./Pages/Rath Yatra Page/RathYatraPage.jsx";
import RathYatraWalkathon from "./Pages/RathYatraWalkathon/RathYatraWalkathon.jsx";
import Janmashtami2025 from "./Pages/Janmashtami2025/Janmashtami2025.jsx";
import Kartik2025 from "./Pages/Kartik2025/Kartik2025.jsx";
import Radhastami2025 from "./Pages/Radhastami2025/Radhastami2025.jsx";
import ContactUs from "./Pages/ContactUs/ContactUs.jsx";
import SUPPORTUs from "./Pages/SUPPORT/Support.jsx";
import PitruPakshaSeva2025 from "./Pages/Pitru Paksha Seva 2025/PitruPakshaSeva2025.jsx";
import DasaraMahotsav2025 from "./Pages/DasaraMahotsav2025/DasaraMahotsav2025.jsx";
import Dashboard from "./Pages/Dashboard/Dashboard.jsx";
import UserProfile from "./Pages/UserProfile/UserProfile.jsx";
import EventsCMS from "./Pages/EventsCMS.jsx";
import ThankYou from "./Components/ThankYou/ThankYou.jsx";
import { DashboardProvider } from "./context/DashboardContext.jsx";
import EventDetails from "./Pages/Blogs/EventDetails.jsx";
import CreateAdmin from "./Pages/CreateAdmin.jsx";
import ProtectedRoutes from "./utils/ProtectedRoutes.jsx";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <DonationProvider>
      <AuthProvider>
        <DashboardProvider>
          <HelmetProvider>
            <Router>
              <div>
                {/* { <BackgroundMusic />} */}
                <Routes>
                  <Route path="/" element={<Home />} />
                  {/* {<Route path="/" element={<RathYatra />} />} */}
                  <Route path="/about" element={<About />} />
                  <Route path="/founder" element={<Founder />} />
                  <Route path="/philosophy" element={<Philosophy />} />
                  <Route path="/mission" element={<Mission />} />
                  <Route path="/more-about-iskcon" element={<MoreAbout />} />
                  <Route path="/nitya-seva" element={<NityaSeva />} />
                  <Route path="/GauSeva" element={<GauSeva />} />

                  <Route path="/DiwaliDonation" element={<DiwaliDonation />} />

                  <Route path="/gita-daan" element={<GitaDaan />} />

                  <Route path="/MahaKumbhMela" element={<MahaKumbhMela />} />
                  <Route path="/Arti" element={<Arti />} />
                  <Route
                    path="/SaturdaySatsang"
                    element={<SaturdaySatsang />}
                  />
                  <Route path="/SundayFeast" element={<SundayFeast />} />
                  <Route path="/yatra" element={<MathuraVrindavan />} />
                  <Route path="/LifeMembership" element={<LifeMembership />} />
                  <Route path="/food-for-life" element={<FoodForLife />} />
                  <Route path="/BhaktiSastri" element={<BhaktiShashtri />} />
                  <Route path="/BhaktiVriksha" element={<BhaktiVriksha />} />
                  <Route path="/YouthSeminar" element={<YouthSeminar />} />
                  <Route path="/GitaForYou" element={<GitaForYou />} />
                  <Route
                    path="/GopalaFunSchool"
                    element={<GopalaFunSchool />}
                  />
                  <Route path="/Counselling" element={<Counselling />} />
                  <Route path="/SocialWork" element={<SocialWork />} />
                  <Route path="/thank-you" element={<ThankYou />} />
                  <Route path="/admin-login" element={<AdminLogin />} />
                  <Route element={<ProtectedRoutes />}>
                    <Route path="/iskconCMS" element={<EventsCMS />} />
                    <Route path="/create-admin" element={<CreateAdmin />} />
                  </Route>
                  <Route path="/event/:id" element={<EventDetails />} />

                  {/* Old corporate Porgram Route */}

                  {/* <Route
            path="/CorporateProgrammes"
            element={<CorporateProgrammes />}
          /> */}
                  {/* temp page rahul */}
                  <Route
                    path="/CorporateProgrammes"
                    element={<CorporateProgram2 />}
                  />
                  <Route path="/policies-usage" element={<PoliciesUsage />} />
                  <Route
                    path="/policies-usage/:slug"
                    element={<PolicyDetail />}
                  />

                  <Route path="/blogs" element={<Blogs />} />
                  <Route
                    path="/significance-of-narasimha"
                    element={<SignificanceOfNarasimha />}
                  />
                  <Route path="/nitya-seva-blog" element={<NityaSevaBlog />} />
                  <Route
                    path="/ekadashi-importance"
                    element={<EkadashiImportance />}
                  />
                  <Route
                    path="/sri-jagannath-rath-yatra"
                    element={<SriJagannathRathYatra />}
                  />
                  <Route
                    path="/sri-krishna-janmashtami"
                    element={<SriKrishnaJanmashtami />}
                  />

                  <Route
                    path="/kirtan-booking"
                    element={<KirtanBookingPage />}
                  />
                  <Route path="/yagna-booking" element={<BookYagna />} />
                  <Route path="/festival" element={<Fastival />} />
                  <Route path="/donation-form/:slug" element={<FormPage />} />
                  <Route path="/courses" element={<Courses />} />
                  <Route path="/HowToReach" element={<HowToReach />} />
                  <Route path="/QuickDonate" element={<QuickDonate />} />
                  <Route path="/DonationTable" element={<DonationTable />} />

                  {/*Temp Route */}
                  <Route path="/donation-temp" element={<DonationTemp />} />
                  <Route path="/gita4You" element={<Gita4YouRegistration />} />
                  <Route path="/anniversary" element={<AnvIskcon />} />
                  <Route path="/GauraPurnima" element={<GauraPurnima />} />

                  <Route
                    path="/VaikuntaEkadashi"
                    element={<VaikuntaEkadashi />}
                  />
                  <Route path="/JointheFamily" element={<JointheFamily />} />
                  <Route path="/RamNavami" element={<RamNavami />} />
                  <Route path="/ChandanYatra" element={<ChandanYatra />} />
                  <Route path="/NarasimhaChaturdashi" element={<Narasimha />} />
                  <Route path="/rathyatra" element={<RathYatra />} />
                  <Route
                    path="/rathyatraDonationPage"
                    element={<RathYatraPage />}
                  />
                  <Route
                    path="/Walkathon2025"
                    element={<RathYatraWalkathon />}
                  />
                  <Route
                    path="/janmashtami2025"
                    element={<Janmashtami2025 />}
                  />
                  <Route path="/Kartik" element={<Kartik2025 />} />
                  <Route path="/radhastami2025" element={<Radhastami2025 />} />
                  <Route
                    path="/pitruPakshaSeva2025"
                    element={<PitruPakshaSeva2025 />}
                  />
                  <Route
                    path="/dasaraAnnadan"
                    element={<DasaraMahotsav2025 />}
                  />
                  <Route path="/contactUs" element={<ContactUs />} />
                  <Route
                    path="/supportIskconVijayawada"
                    element={<SUPPORTUs />}
                  />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/UserProfile" element={<UserProfile />} />

                  <Route path="/StepsToBhakti" element={<StepsToBhakti />} />
                  <Route path="/HD-Photos-Videos" element={<Gallery />} />
                  {/* <Route path="/DonationForm/:id" element={<DonationForm />} /> */}
                </Routes>
                {/* <VisiterCounter/> */}
                <WhatsAppScroll />
                <BottomNavigation />
              </div>
            </Router>
          </HelmetProvider>
        </DashboardProvider>
      </AuthProvider>
    </DonationProvider>
  </React.StrictMode>,
);
