 import "./StatsCard.css";
import { motion } from "framer-motion";

function StatsCard({ title, value, color }) {

    return (

        <motion.div

            whileHover={{
                scale:1.05
            }}

            className="stats-card"

        >

            <div

                className="stats-circle"

                style={{
                    background:color
                }}

            ></div>

            <div>

                <h3>{value}</h3>

                <p>{title}</p>

            </div>

        </motion.div>

    );

}

export default StatsCard;