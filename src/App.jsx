// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BankLayout from "./components/layout/BankLayout";

// Pages
import Dashboard from "./pages/Dashboard";
import SendMoney from "./pages/SendMoney";
import Transfer from "./pages/Transfer";
import History from "./pages/History";
import Profile from "./pages/Profile";
import Wallet from "./pages/Wallet";
import Notifications from "./pages/Notifications";

// Utility pages
import BuyAirtime from "./pages/BuyAirtime";
import BuyData from "./pages/BuyData";
import PayTV from "./pages/PayTV";
import PayBills from "./pages/PayBills";
import OtherServices from "./pages/OtherServices";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BankLayout />}>
          <Route index element={<Dashboard />} />

          {/* Core banking */}
          <Route path="send-money" element={<SendMoney />} />
          <Route path="transfer" element={<Transfer />} />
          <Route path="history" element={<History />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="profile" element={<Profile />} />
          <Route path="notifications" element={<Notifications />} />

          {/* Utility */}
          <Route path="buy-airtime" element={<BuyAirtime />} />
          <Route path="buy-data" element={<BuyData />} />
          <Route path="pay-tv" element={<PayTV />} />
          <Route path="pay-bills" element={<PayBills />} />
          <Route path="other-services" element={<OtherServices />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}