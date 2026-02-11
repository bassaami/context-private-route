import React, { use } from 'react';
import { AuthContext } from '../conTextAPI/AuthContext';

const Profile = () => {

const { user} = use(AuthContext)

    return (
        <div className='my-30 text-4xl'>
            {user?.email}
            
        </div>
    );
};

export default Profile;


