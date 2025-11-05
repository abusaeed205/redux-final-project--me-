import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000",
  }),
  tagTypes: ["Users"], //--------------- 01
  endpoints: (build) => ({
    getUser: build.query({
      query: ({ page, limit }) => `/users?page=${page}&_per_page=${limit}`,
      providesTags: ["Users"], //-------02
    }),
    //----------------------------------- Add New users to api--------------------------------
    addUsers: build.mutation({
      query: (data) => ({
        url: "/users",
        method: "POST",
        body: data,
      }),
      //----03 .যখন নতুন user যুক্ত হচ্ছে তখন  invalidatesTags: ["Users"] এর মাধ্যমে Api টা রিলোড নিতেছে ,এই Tags না দিলে মেন্যুয়াল ভাবে রিফ্রেশ করা লাগতো ।
      invalidatesTags: ["Users"],
    }),
    // ---------------------------------delete a user function api-------------------------------
    deleteUser: build.mutation({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Users"],
    }),

    //---------------------------------01. get single user details for (Updates User)--------------
    getUserByID: build.query({
      query: (id) => `/users/${id}`,
    }),
    //---------------------------------------02. Update a User--------------------------------------
    updateUserById: build.mutation({
      query: ({ id, ...data }) => ({
        url: `/users/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Users"],
    }),
  }),
});

export const {
  useGetUserQuery,
  useAddUsersMutation,
  useDeleteUserMutation,
  useGetUserByIDQuery,
  useUpdateUserByIdMutation,
} = userApi;

export default userApi;
