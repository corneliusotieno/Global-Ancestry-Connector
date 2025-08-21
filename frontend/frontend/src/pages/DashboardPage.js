import React, { useState, useEffect } from 'react';
import MemberForm from '../components/MemberForm';
import TreeView from '../components/TreeView';
import api from '../services/api';

const DashboardPage = () => {
    const [family, setFamily] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getMyTree = async () => {
            try {
                const res = await api.get('/people/mytree');
                setFamily(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        getMyTree();
    }, []);

    const handleAddPerson = (newPerson) => {
        setFamily([...family, newPerson]);
    };

    if (loading) {
        return <div>Loading your tree...</div>;
    }

    return (
        <div>
            <MemberForm family={family} onAddPerson={handleAddPerson} />
            <TreeView family={family} />
        </div>
    );
};

export default DashboardPage;