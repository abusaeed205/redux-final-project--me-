import { useForm } from "react-hook-form";
import { useAddUsersMutation } from "../../redux/features/User/UserApi";

const AddNewUser = () => {
    const { register, handleSubmit } = useForm();

    const [AddNewUser] = useAddUsersMutation() // এটার মাধ্যমে সার্ভারে ডাটা যাচ্ছে 
    const onSubmit = async (data) => {
        console.log(data);
        try {
            await AddNewUser({ ...data, isActive: false })
            alert("user Add Successfully")
        } catch (error) {
            console.log("Error creating New User", error);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen from-blue-50 via-white to-blue-100 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
                    Add New User
                </h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* Name */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Full Name</label>
                        <input
                            {...register("name", { required: true })}
                            placeholder="Enter full name"
                            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Email Address</label>
                        <input
                            type="email"
                            {...register("email", { required: true })}
                            placeholder="Enter email"
                            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                        />
                    </div>

                    {/* Age */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Age</label>
                        <input
                            type="number"
                            {...register("age", { required: true })}
                            placeholder="Enter age"
                            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                        />
                    </div>

                    {/* Gender */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Gender</label>
                        <select
                            {...register("gender", { required: true })}
                            className="w-full border border-gray-300 p-3 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                        >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                    </div>

                    {/* City */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">City</label>
                        <input
                            {...register("city", { required: true })}
                            placeholder="Enter city name"
                            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition duration-300 shadow-md"
                    >
                        Add User
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddNewUser;
