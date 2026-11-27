import {useState} from "react"
import api from "../../services/api"

import React from 'react'

const CreateRoom = ({onRoomCreated}) => {

    const [formData, setFormData]=useState({
        name:"",
        description:""
    })

    const[loading, setLoading]=useState(false);
    const[error, setError]=useState("");
    const [success, setSuccess]=useState("")

    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit= async(e)=>{
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try{
            await api.post("/rooms",formData)
            setSuccess("Chat room created Successfully");

            setFormData({
                name:"",
                description:""
            })
            await onRoomCreated();
        }
        catch(err){
            setError(
                err.response?.data?.message ||
                "Unable to create chat room"
            )
        }
    }
 return (
        <div className="mb-4">

            <h5>Create Room</h5>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {success && (
                <div className="alert alert-success">
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    className="form-control mb-2"
                    placeholder="Room name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    className="form-control mb-2"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                />

                <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={loading || !formData.name.trim()}
                >
                    {loading ? "Creating..." : "Create Room"}
                </button>

            </form>

        </div>
    );
};

export default CreateRoom;