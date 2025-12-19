import { gql, useQuery } from "@apollo/client";
import { useState } from "react";

// TypeScript type for a single role
type UserType = {
  UserType: string;
  value: string;
  id: string;
};

// GraphQL Query (must match backend schema)
const GET_USER_TYPE = gql`
  query GetUserTypes {
  userTypes {
    userType
    value
    id
  }
  }
`;

const UserTypePage = () => {
  const { loading, error, data } = useQuery(GET_USER_TYPE);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  if (loading) return <p className="text-gray-500">Loading roles...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;
  console.log("Fetched User Types:", data);

  const handleSelect = (role: string) => {
    setSelectedRole(role);
    console.log("Selected User Role:", role);
    // TODO: Redirect, save in context, or call mutation
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-6">Who are you?</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
        {data.userTypes.map((role: UserType, index: number) => (
          <button
            key={index}
            onClick={() => handleSelect(role.value)} // use value as unique key
            className={`p-4 rounded-2xl shadow-md border text-lg font-medium transition ${
              selectedRole === role.value
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {role.UserType}
          </button>
        ))}
      </div>

      {selectedRole && (
        <p className="mt-6 text-lg text-gray-600">
          ✅ You selected: <span className="font-semibold">{selectedRole}</span>
        </p>
      )}
    </div>
  );
};

export default UserTypePage;
