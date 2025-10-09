import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./global.css";

import { BrowserRouter, Route, Routes } from "react-router";

// home
import Home from "@/pages/home";

// authentication
import Authentication from "@/pages/authentication";
import AccountVerification from "@/pages/authentication/account-verification";
import GoogleVerification from "@/pages/authentication/google-verification";

// dashboard
import Dashboard from "@/pages/dashboard";
import OrderHistory from "@/pages/order-history";

// trade
import Trade from "@/pages/trade";

// backtest
import BackTest from "./pages/backtest";

// utils
import { ProtectedRoute } from "@/components/protected";
import NotFound from "@/pages/not-found";

const App = () => {
    return (
        <StrictMode>
            <BrowserRouter>
                <Routes>
                    {/* home route */}
                    <Route path="/" element={<Home />} />

                    {/* register / login in your account, and email verification */}
                    <Route path="/authentication" element={<Authentication />} />
                    <Route path="/account-verification/:token" element={<AccountVerification />} />
                    <Route path="/google-verification/:token" element={<GoogleVerification />} />

                    {/* your account dashboard */}
                    <Route path="/dashboard" element={<ProtectedRoute children={<Dashboard />} />} />
                    <Route path="/order-history" element={<ProtectedRoute children={<OrderHistory />} />} />

                    {/* trade */}
                    <Route path="/trade" element={<ProtectedRoute children={<Trade />} />} />

                    {/* backtest */}
                    <Route path="/backtest" element={<ProtectedRoute children={<BackTest />} />} />

                    {/* not found page */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </StrictMode>
    );
};

createRoot(document.getElementById("root")!).render(<App />);
