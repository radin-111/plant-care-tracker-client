import React, { use } from 'react';
import { AuthContext } from '../../Context/AuthContext';
import Swal from 'sweetalert2';


const AddPlants = () => {
    const { user ,userInfo} = use(AuthContext)
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target)
        const form = Object.fromEntries(formData.entries())
        fetch("https://server-plant-care-tracker.vercel.app/plants", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(form)
        })
            .then(res => res.json())
            .then(d => {
                if (d.insertedId) {
                    Swal.fire({

                        icon: "success",
                        title: "Plant Added Successfully",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })

        e.target.reset();

    }
    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">Add New Plant</h2>
            <form
                onSubmit={handleSubmit}

                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Image URL</span>
                    </label>
                    <input type="url" name="image" placeholder="https://example.com/image.jpg" className="input input-bordered w-full" required />
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Plant Name</span>
                    </label>
                    <input type="text" name="name" className="input input-bordered w-full" required />
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Category</span>
                    </label>
                    <select name="category" className="select select-bordered w-full" required>
                        <option value="">-- Select Category --</option>
                        <option value="succulent">Succulent</option>
                        <option value="fern">Fern</option>
                        <option value="flowering">Flowering</option>
                        <option value="cactus">Cactus</option>
                        <option value="herb">Herb</option>
                        <option value="tree">Tree</option>
                        <option value="shrub">Shrub</option>
                        <option value="grass">Grass</option>
                        <option value="vine">Vine</option>
                        <option value="aquatic">Aquatic</option>
                        <option value="indoor">Indoor</option>
                        <option value="tropical">Tropical</option>
                    </select>
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Description</span>
                    </label>
                    <textarea name="description" rows="4" className="textarea textarea-bordered w-full" required></textarea>
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Care Level</span>
                    </label>
                    <select name="care_level" className="select select-bordered w-full" required>
                        <option value="">-- Select Care Level --</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>

                    </select>
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Watering Frequency</span>
                    </label>
                    <input type="text" name="watering_frequency" placeholder="e.g., every 3 days" className="input input-bordered w-full" required />
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Last Watered Date</span>
                    </label>
                    <input type="date" name="last_watered_date" className="input input-bordered w-full" required />
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Next Watering Date</span>
                    </label>
                    <input type="date" name="next_watering_date" className="input input-bordered w-full" required />
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Health Status</span>
                    </label>
                    <input type="text" name="health_status" className="input input-bordered w-full" required />
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">User email</span>
                    </label>
                    <input type="text" name="user_email" defaultValue={user.email} readOnly className="input input-bordered w-full bg-gray-100 text-gray-600" />
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">User Name</span>
                    </label>
                    <input type="text" name="user_name" defaultValue={user?.emailVerified ? user.displayName : userInfo.name} readOnly className="input input-bordered w-full bg-gray-100 text-gray-600" />
                </div>
                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Sunlight</span>
                    </label>
                    <input type="text" name="sunlight" placeholder="e.g., Bright indirect light" className="input input-bordered w-full" required />
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Soil Type</span>
                    </label>
                    <input type="text" name="soil" placeholder="e.g., Well-draining potting mix" className="input input-bordered w-full" required />
                </div>


                <div className="lg:col-span-2">
                    <button type="submit" className="btn btn-success w-full">Add Plant</button>
                </div>
            </form>
        </div>
    );
};

export default AddPlants;