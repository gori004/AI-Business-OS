import { useState } from "react";
import "./AddBusinessModal.css";
import { createBusiness } from "../services/businessService";

function AddBusinessModal({ onClose, onCreated }) {

    const [formData, setFormData] = useState({
        name: "",
        industry: "",
        website: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await createBusiness(formData);

            onCreated();

            onClose();

        } catch (error) {

            console.log(error);

            alert("Business creation failed.");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h2>Add New Business</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Business Name"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="industry"
                        placeholder="Industry"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="website"
                        placeholder="Website"
                        onChange={handleChange}
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        onChange={handleChange}
                    ></textarea>

                    <div className="modal-buttons">

                        <button
                            type="submit"
                        >
                            {loading ? "Creating..." : "Create"}
                        </button>

                        <button
                            type="button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default AddBusinessModal;