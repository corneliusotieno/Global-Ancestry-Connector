import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const PublicProfilesPage = () => {
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfiles = async () => {
            try {
                const res = await api.get('/people/public-profiles');
                setProfiles(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchProfiles();
    }, []);

    if (loading) {
        return <div>Loading public profiles...</div>;
    }

    return (
        <div className="form-container">
            <h2>Public Profiles</h2>
            {profiles.length > 0 ? (
                <ul>
                    {profiles.map(profile => (
                        <li key={profile.user_id}>
                            {profile.email} - <Link to={`/tree/${profile.user_id}`}>View Tree</Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No public profiles found.</p>
            )}
        </div>
    );
};

export default PublicProfilesPage;