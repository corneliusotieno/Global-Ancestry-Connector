const db = require('../config/db');

// Add a person to the logged-in user's tree
exports.addPerson = async (req, res) => {
    const { secondName, surname, birthYear, deathYear, parentId, isPublic } = req.body;
    const ownerId = req.user.id;

    try {
        const newPerson = await db.query(
            `INSERT INTO people (owner_id, second_name, surname, birth_year, death_year, parent_id, is_public) 
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [ownerId, secondName, surname, birthYear || null, deathYear || null, parentId || null, isPublic || false]
        );
        res.json(newPerson.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get the full family tree for the logged-in user
exports.getMyTree = async (req, res) => {
    try {
        const tree = await db.query('SELECT * FROM people WHERE owner_id = $1', [req.user.id]);
        res.json(tree.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Update a person's details
exports.updatePerson = async (req, res) => {
    const { secondName, surname, birthYear, deathYear, parentId, isPublic } = req.body;
    const personId = req.params.id;

    try {
        // Verify the person belongs to the user
        const person = await db.query('SELECT * FROM people WHERE person_id = $1 AND owner_id = $2', [personId, req.user.id]);
        if (person.rows.length === 0) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        const updatedPerson = await db.query(
            `UPDATE people SET second_name = $1, surname = $2, birth_year = $3, death_year = $4, parent_id = $5, is_public = $6 
             WHERE person_id = $7 RETURNING *`,
            [secondName, surname, birthYear || null, deathYear || null, parentId || null, isPublic, personId]
        );
        res.json(updatedPerson.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Delete a person
exports.deletePerson = async (req, res) => {
    const personId = req.params.id;
    try {
        // Verify the person belongs to the user
        const person = await db.query('SELECT * FROM people WHERE person_id = $1 AND owner_id = $2', [personId, req.user.id]);
        if (person.rows.length === 0) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        await db.query('DELETE FROM people WHERE person_id = $1', [personId]);
        res.json({ msg: 'Person removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get a list of users with public profiles
exports.getPublicProfiles = async (req, res) => {
    try {
        const publicUsers = await db.query(
            `SELECT DISTINCT u.user_id, u.email FROM users u JOIN people p ON u.user_id = p.owner_id WHERE p.is_public = TRUE`
        );
        res.json(publicUsers.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get the full family tree for a given public user ID
exports.getTreeByUserId = async (req, res) => {
    try {
        const tree = await db.query('SELECT * FROM people WHERE owner_id = $1', [req.params.userId]);
        // Optional: Check if the user has at least one public person before returning
        const isPublic = tree.rows.some(p => p.is_public);
        if(!isPublic && tree.rows.length > 0) {
            return res.status(403).json({ msg: 'This user\'s tree is private.' });
        }
        res.json(tree.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// The core logic to find the most recent common ancestor
exports.findCommonAncestor = async (req, res) => {
    const { person1_id, person2_id } = req.query;

    if (!person1_id || !person2_id) {
        return res.status(400).json({ msg: 'Please provide two person IDs.' });
    }

    try {
        // Helper function to trace lineage to the root
        const getAncestors = async (personId) => {
            let ancestors = new Set();
            let currentId = personId;
            while (currentId) {
                const result = await db.query('SELECT parent_id FROM people WHERE person_id = $1', [currentId]);
                if (result.rows.length === 0) break;
                currentId = result.rows[0].parent_id;
                if (currentId) {
                    ancestors.add(currentId);
                }
            }
            return ancestors;
        };

        const ancestors1 = await getAncestors(person1_id);
        
        // Now trace person2's lineage and find the first match
        let currentId2 = person2_id;
        while(currentId2) {
            const result = await db.query('SELECT person_id, parent_id, second_name, surname FROM people WHERE person_id = $1', [currentId2]);
            if(result.rows.length === 0) break;

            const currentPerson = result.rows[0];
            if (ancestors1.has(currentPerson.person_id)) {
                return res.json({
                    found: true,
                    ancestor: currentPerson
                });
            }
            currentId2 = currentPerson.parent_id;
        }

        res.json({ found: false, msg: 'No common ancestor found.' });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};