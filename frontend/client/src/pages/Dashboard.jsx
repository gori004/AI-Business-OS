 import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatsCard from "../components/StatsCard";
import BusinessCard from "../components/BusinessCard";
import RecentActivity from "../components/RecentActivity";
import AddBusinessModal from "../components/AddBusinessModal";

import RevenueChart from "../components/charts/RevenueChart";
import BusinessPieChart from "../components/charts/BusinessPieChart";
import AIUsageChart from "../components/charts/AIUsageChart";

import { getBusinesses } from "../services/businessService";
import { getAnalytics } from "../services/analyticsService";

import "../styles/dashboard.css";

function Dashboard() {

    const [businesses, setBusinesses] = useState([]);
    const [analytics, setAnalytics] = useState({
        totalBusinesses: 0,
        totalAIChats: 0,
        industries: []
    });

    const [showModal, setShowModal] = useState(false);
    const [selectedBusiness, setSelectedBusiness] = useState(null);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const businessData = await getBusinesses();

            setBusinesses(
                businessData.businesses || []
            );

            const analyticsData =
                await getAnalytics();

            setAnalytics(analyticsData);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="layout">

            <Sidebar />

            <div className="content">

                <Header
                    onAddBusiness={() => {

                        setSelectedBusiness(null);

                        setShowModal(true);

                    }}
                />

                <div className="stats-grid">

                    <StatsCard
                        title="Businesses"
                        value={analytics.totalBusinesses}
                        color="#6366f1"
                    />

                    <StatsCard
                        title="AI Requests"
                        value={analytics.totalAIChats}
                        color="#10b981"
                    />

                    <StatsCard
                        title="Growth"
                        value="+24%"
                        color="#f59e0b"
                    />

                    <StatsCard
                        title="Performance"
                        value="98%"
                        color="#ef4444"
                    />

                </div>

                <div className="charts-grid">

                    <RevenueChart />

                    <BusinessPieChart
                        data={analytics.industries}
                    />

                </div>

                <div className="charts-grid">

                    <AIUsageChart />

                </div>

                <h2 className="section-title">

                    My Businesses

                </h2>

                <div className="business-grid">

                    {businesses.length === 0 ? (

                        <p>No businesses found.</p>

                    ) : (

                        businesses.map((business) => (

                            <BusinessCard
                                key={business._id}
                                business={business}
                                onDelete={loadDashboard}
                                onEdit={(business) => {

                                    setSelectedBusiness(
                                        business
                                    );

                                    setShowModal(true);

                                }}
                            />

                        ))

                    )}

                </div>

                <RecentActivity />

            </div>

            {showModal && (

                <AddBusinessModal
                    business={selectedBusiness}
                    onClose={() => {

                        setShowModal(false);

                        setSelectedBusiness(null);

                    }}
                    onCreated={loadDashboard}
                />

            )}

        </div>

    );

}

export default Dashboard;