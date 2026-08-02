 import "./BusinessCard.css";
import { deleteBusiness } from "../services/businessService";
import { useNavigate } from "react-router-dom";

function BusinessCard({
    business,
    onDelete,
    onEdit
}) {
const navigate = useNavigate();
    const handleDelete = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this business?"
        );

        if (!confirmDelete) return;

        try {

            await deleteBusiness(business._id);

            onDelete();

        } catch (error) {

            console.log(error);

            alert("Failed to delete business");

        }

    };

    return (

        <div className="business-card">

            <h2>{business.name}</h2>

            <span>{business.industry}</span>

            <p>{business.description}</p>

            {business.website && (
                <a
                    href={business.website}
                    target="_blank"
                    rel="noreferrer"
                    className="website-link"
                >
                    🌐 {business.website}
                </a>
            )}

            <div className="card-buttons">

               <button
    onClick={() => navigate(`/ai/${business._id}`)}
>
    🤖 AI Assistant
</button>

                <button onClick={() => onEdit(business)}
                    >
                    ✏ Edit
                </button>

                <button
                    className="danger"
                    onClick={handleDelete}
                >
                    🗑 Delete
                </button>

            </div>

        </div>

    );

}

export default BusinessCard;