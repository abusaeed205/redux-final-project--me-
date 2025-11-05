

import { useState } from 'react';
import { useDeleteUserMutation, useGetUserQuery } from '../../redux/features/User/UserApi';
import { Link } from 'react-router';

const User = () => {
    const [page, setPages] = useState(1)
    const limit = 5
    const { data: users = [], error, isLoading } = useGetUserQuery({ page, limit });
    const [deleteUser] = useDeleteUserMutation()

    console.log(users);

    if (isLoading) return <p className="text-center text-gray-500 mt-10">Loading...</p>;
    if (error) return <p className="text-center text-red-500 mt-10">Something went wrong!</p>;

    const handleDelete = async (id) => {
        try {
            await deleteUser(id)
            alert("Delete Successfully")
        } catch (error) {
            console.log("Error Deleting User", error);
        }

    }

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <h2 className="text-3xl font-bold text-center mb-6 text-gray-700">User Information</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {users?.map((user, index) => (
                    <div
                        key={user.id}
                        className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
                    >
                        {/* Serial Number */}
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="text-xl font-semibold text-gray-800">
                                {index + 1}. {user.name}
                            </h3>
                            <span
                                className={`text-sm font-medium px-3 py-1 rounded-full ${user.isActive
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-red-100 text-red-600'
                                    }`}
                            >
                                {user.isActive ? 'Active' : 'Inactive'}
                            </span>
                        </div>

                        {/* User Details */}
                        <div className="text-gray-600 space-y-1">
                            <p><span className="font-medium">Email:</span> {user.email}</p>
                            <p><span className="font-medium">Age:</span> {user.age}</p>
                            <p><span className="font-medium">Gender:</span> {user.gender}</p>
                            <p><span className="font-medium">City:</span> {user.city}</p>
                        </div>

                        {/* Delete Button */}
                        <div className="mt-4 flex justify-end gap-2">
                            <button onClick={() => handleDelete(user.id)} className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg shadow-sm transition-colors duration-200">
                                Delete
                            </button>
                            <Link to={`/editeuser/${user?.id}`}>
                                <button className="bg-blue-600 hover:bg-green-500 text-white font-semibold px-4 py-2 rounded-lg shadow-sm transition-colors duration-200">Update</button>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default User;


