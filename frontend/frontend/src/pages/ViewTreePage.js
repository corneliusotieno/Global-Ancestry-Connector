import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import TreeView from '../components/TreeView';
import api from '../services/api';
import AuthContext from '../context/AuthContext';

const ViewTreePage = () => {
    const { userId } = useParams();
    const { user: currentUser } = useContext(AuthContext);

    const [family, setFamily] = useState([]);
    const [loading, setLoading] = useState(true);
    const [myTree, setMyTree] = useState([]);
    const [ancestorResult, setAncestorResult] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchTrees = async () => {
            try {
                // Fetch the public tree
                const resPublic = await api.get(`/people/tree/${userId}`);
                setFamily(resPublic.data);

                // Fetch my own tree to find my root person
                const resMine = await api.get('/people/mytree');
                setMyTree(resMine.data);

                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchTrees();
    }, [userId]);

    const findAncestor = async () => {
        const myRoot = myTree.find(p => p.is_public);
        const theirRoot = family.find(p => p.is_public);

        if (!myRoot || !theirRoot) {
            alert('Both users must have a public person in their tree to find a connection.');
            return;
        }

        try {
            const res = await api.get(`/people/search/common-ancestor?person1_id=${myRoot.person_id}&person2_id=${theirRoot.person_id}`);
            setAncestorResult(res.data);
            setIsModalOpen(true);
        } catch (err) {
            console.error(err);
            alert('An error occurred while searching.');
        }
    };

    if (loading) {
        return <div>Loading tree...</div>;
    }

    // Don't show the search button if viewing my own public tree
    const isMyOwnTree = currentUser && parseInt(userId) === currentUser.user_id;

    return (
        <div>
            {!isMyOwnTree && (
                <button onClick={findAncestor} className="btn" style={{marginTop: '1rem'}}>
                    Find Shared Ancestors With This User
                </button>
            )}

            <TreeView family={family} />

            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Search Result</h3>
                        {ancestorResult && ancestorResult.found ? (
                            <p>
                                A common ancestor was found! <br/>
                                <strong>{ancestorResult.ancestor.second_name} {ancestorResult.ancestor.surname}</strong>
                            </p>
                        ) : (
                            <p>No common ancestor could be found between your public profiles.</p>
                        )}
                        <button onClick={() => setIsModalOpen(false)} className="btn">Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ViewTreePage;