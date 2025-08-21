import React from 'react';

// Recursive component to render each level of the tree
const TreeNode = ({ person, allPeople }) => {
    // Find all direct children of the current person
    const children = allPeople.filter(p => p.parent_id === person.person_id);

    return (
        <li>
            <div className="member-card">
                <div className="name">{person.second_name} {person.surname}</div>
                <div className="lifespan">{person.birth_year || '?'} - {person.death_year || 'Present'}</div>
            </div>
            {children.length > 0 && (
                <ul>
                    {children.map(child => (
                        <TreeNode key={child.person_id} person={child} allPeople={allPeople} />
                    ))}
                </ul>
            )}
        </li>
    );
};

const TreeView = ({ family }) => {
    if (!family || family.length === 0) {
        return <p>Your family tree is empty. Add a person to get started.</p>;
    }

    // Find the root members (those with no parent in this tree)
    const rootMembers = family.filter(p => !p.parent_id || p.parent_id === 0);

    return (
        <div className="tree-container-wrapper">
            <h2>Family Tree</h2>
            <div className="tree">
                <ul>
                    {rootMembers.map(person => (
                        <TreeNode key={person.person_id} person={person} allPeople={family} />
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default TreeView;