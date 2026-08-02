 import { useState, useEffect } from "react";
import {
    createBusiness,
    updateBusiness
} from "../services/businessService";
import "./AddBusinessModal.css";

function AddBusinessModal({
    onClose,
    onCreated,
    business = null
}) {

    const [form, setForm] = useState({
        name: "",
        industry: "",
        website: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        if (business) {

            setForm({
                name: business.name || "",
                industry: business.industry || "",
                website: business.website || "",
                description: business.description || ""
            });

        }

    }, [business]);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            if (business) {

                await updateBusiness(
                    business._id,
                    form
                );

            } else {

                await createBusiness(form);

            }

            onCreated();
            onClose();

        } catch (err) {

            console.log(err);

            alert("Failed to save business");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h2>

                    {business
                        ? "Edit Business"
                        : "Add Business"}

                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        name="name"
                        placeholder="Business Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="industry"
                        placeholder="Industry"
                        value={form.industry}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="website"
                        placeholder="Website"
                        value={form.website}
                        onChange={handleChange}
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={form.description}
                        onChange={handleChange}
                    />

                    <div className="modal-buttons">

                        <button type="submit">

                            {loading
                                ? "Saving..."
                                : business
                                ? "Update"
                                : "Create"}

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