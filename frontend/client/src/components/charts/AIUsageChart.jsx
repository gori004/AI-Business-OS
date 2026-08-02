import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const data = [
    { day: "Mon", ai: 12 },
    { day: "Tue", ai: 18 },
    { day: "Wed", ai: 24 },
    { day: "Thu", ai: 15 },
    { day: "Fri", ai: 28 },
    { day: "Sat", ai: 20 },
    { day: "Sun", ai: 32 }
];

function AIUsageChart() {

    return (

        <div className="chart-card">

            <h3>🤖 Weekly AI Usage</h3>

            <ResponsiveContainer
                width="100%"
                height={320}
            >

                <BarChart data={data}>

                    <XAxis dataKey="day" />

                    <YAxis />

                    <Tooltip />

                    <Bar
                        dataKey="ai"
                        fill="#7c3aed"
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}

export default AIUsageChart;