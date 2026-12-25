
const UserCard = ({ user }) => {
  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow">

      {/* Header */}
      <div className="bg-linear-to-r from-blue-600 to-indigo-600 p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white text-blue-600 flex items-center justify-center text-2xl font-bold uppercase">
            {user.name.firstname[0]}
          </div>

          <div>
            <h2 className="text-xl font-bold capitalize">
              {user.name.firstname} {user.name.lastname}
            </h2>
            <p className="text-blue-100">@{user.username}</p>
          </div>
        </div>
      </div>

      {/* User Details */}
      <div className="p-6 space-y-4">

        <div>
          <p className="text-sm text-gray-500">Email</p>
          <p className="font-medium text-gray-800">{user.email}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Phone</p>
          <p className="font-medium text-gray-800">{user.phone}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Address</p>
          <p className="font-medium text-gray-800 capitalize">
            {user.address.number}, {user.address.street},
            {" "}{user.address.city}
          </p>
          <p className="text-sm text-gray-500">
            ZIP: {user.address.zipcode}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t pt-4">
          <div>
            <p className="text-sm text-gray-500">User ID</p>
            <p className="font-semibold text-gray-800">{user.id}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Location</p>
            <p className="font-semibold text-gray-800">
              {user.address.geolocation.lat},
              {" "}{user.address.geolocation.long}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserCard;
