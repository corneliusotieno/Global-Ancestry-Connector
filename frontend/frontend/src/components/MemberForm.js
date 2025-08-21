import React, { useState } from 'react';
import api from '../services/api';

const MemberForm = ({ family, onAddPerson }) => {
    const [formData, setFormData] = useState({
        secondName: '',
        surname: '',
        birthYear: '',
        deathYear: '',
        parentId: '0',
        isPublic: false
    });

    const { secondName, surname, birthYear, deathYear, parentId, isPublic } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
    const onCheckboxChange = e => setFormData({ ...formData, [e.target.name]: e.target.checked });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const res = await api.post('/people', formData);
            onAddPerson(res.data); // Update parent component's state
            setFormData({
                secondName: '',
                surname: '',
                birthYear: '',
                deathYear: '',
                parentId: '0',
                isPublic: false
            });
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="form-container">
            <h2>Add a Family Member</h2>
            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <label>Second Name</label>
                    <input type="text" name="secondName" value={secondName} onChange={onChange} required />
                </div>
                <div className="form-group">
                    <label>Surname</label>
                    <input type="text" name="surname" value={surname} onChange={onChange} required />
                </div>
                <div className="form-group">
                    <label>Birth Year</label>
                    <input type="number" name="birthYear" value={birthYear} onChange={onChange} />
                </div>
                <div className="form-group">
                    <label>Death Year</label>
                    <input type="number" name="deathYear" value={deathYear} onChange={onChange} />
                </div>
                <div className="form-group">
                    <label>Parent</label>
                    <select name="parentId" value={parentId} onChange={onChange}>
                        <option value="0">-- This is a Root Ancestor --</option>
                        {family.map(member => (
                            <option key={member.person_id} value={member.person_id}>
                                {member.second_name} {member.surname}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>
                        <input type="checkbox" name="isPublic" checked={isPublic} onChange={onCheckboxChange} />
                        Make this person's profile public? (Allows others to find shared ancestors with this person)
                    </label>
                </div>
                <input type="submit" value="Add Member" className="btn btn-block" />
            </form>
        </div>
    );
};

export default MemberForm;