const express = require("express");
const mysql = require('mysql2/promise');
const uuid = require('uuid');
const app = express();
const port = 3000;
const cors = require('cors');

// Create connection pool for better performance
const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    database: "StanLifeCare",
    password: "Harsh123@",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

app.use(cors({
    origin: '*', // Allow all origins (for development)
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));


// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware for logging requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Test database connection
pool.getConnection()
    .then(connection => {
        console.log('✅ Database connected successfully');
        connection.release();
    })
    .catch(err => {
        console.error('❌ Database connection failed:', err.message);
    });

// ==================== ROUTES ====================

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to StanLifeCare API",
        version: "1.0.0",
        endpoints: {
            doctors: {
                getAll: "GET /api/doctors",
                getById: "GET /api/doctors/:id",
                create: "POST /api/doctors",
                update: "PUT /api/doctors/:id",
                delete: "DELETE /api/doctors/:id",
                getBySpeciality: "GET /api/doctors/speciality/:speciality",
                getByLocation: "GET /api/doctors/location/:location"
            }
        }
    });
});

// About route
app.get("/about", (req, res) => {
    res.json({
        name: "StanLifeCare Hospital Management System",
        description: "Comprehensive healthcare management solution",
        features: ["Doctor Management", "Patient Records", "Appointment Scheduling"]
    });
});

// ==================== DOCTOR API ENDPOINTS ====================

// GET all doctors
app.get("/api/doctors", async (req, res) => {
    try {
        const [doctors] = await pool.query('SELECT * FROM Stan_Doctor ORDER BY created_at DESC');
        res.status(200).json({
            success: true,
            count: doctors.length,
            data: doctors
        });
    } catch (error) {
        console.error('Error fetching doctors:', error);
        res.status(500).json({
            success: false,
            message: "Error fetching doctors",
            error: error.message
        });
    }
});

// GET doctor by ID
app.get("/api/doctors/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const [doctors] = await pool.query('SELECT * FROM Stan_Doctor WHERE doctor_id = ?', [id]);
        
        if (doctors.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }
        
        res.status(200).json({
            success: true,
            data: doctors[0]
        });
    } catch (error) {
        console.error('Error fetching doctor:', error);
        res.status(500).json({
            success: false,
            message: "Error fetching doctor",
            error: error.message
        });
    }
});

// POST - Create new doctor
app.post("/api/doctors", async (req, res) => {
    try {
        const {
            doctor_fname,
            doctor_lname,
            doctor_phone,
            doctor_Email,
            doctor_Speciality,
            doctor_dob,
            doctor_Location,
            doctor_gender,
            doctor_qualification,
            doctor_experience_years,
            doctor_license_number,
            doctor_consultation_fee,
            doctor_address,
            doctor_city,
            doctor_state,
            doctor_pincode,
            doctor_available_days,
            doctor_available_time,
            doctor_status,
            doctor_profile_image,
            doctor_joining_date,
            doctor_emergency_contact
        } = req.body;

        // Validation
        if (!doctor_fname || !doctor_lname || !doctor_phone || !doctor_Speciality || !doctor_dob) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields: doctor_fname, doctor_lname, doctor_phone, doctor_Speciality, doctor_dob"
            });
        }

        // Check if phone or email already exists
        const [existing] = await pool.query(
            'SELECT * FROM Stan_Doctor WHERE doctor_phone = ? OR (doctor_Email IS NOT NULL AND doctor_Email = ?)',
            [doctor_phone, doctor_Email || null]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Doctor with this phone or email already exists"
            });
        }

        // Insert new doctor
        const query = `
            INSERT INTO Stan_Doctor (
                doctor_fname, doctor_lname, doctor_phone, doctor_Email, 
                doctor_Speciality, doctor_dob, doctor_Location, doctor_gender,
                doctor_qualification, doctor_experience_years, doctor_license_number,
                doctor_consultation_fee, doctor_address, doctor_city, doctor_state,
                doctor_pincode, doctor_available_days, doctor_available_time,
                doctor_status, doctor_profile_image, doctor_joining_date,
                doctor_emergency_contact
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
            doctor_fname,
            doctor_lname,
            doctor_phone,
            doctor_Email || null,
            doctor_Speciality,
            doctor_dob,
            doctor_Location || null,
            doctor_gender || 'Other',
            doctor_qualification || null,
            doctor_experience_years || 0,
            doctor_license_number || null,
            doctor_consultation_fee || null,
            doctor_address || null,
            doctor_city || null,
            doctor_state || null,
            doctor_pincode || null,
            doctor_available_days || null,
            doctor_available_time || null,
            doctor_status || 'Active',
            doctor_profile_image || null,
            doctor_joining_date || new Date().toISOString().split('T')[0],
            doctor_emergency_contact || null
        ];

        const [result] = await pool.query(query, values);

        // Fetch the newly created doctor
        const [newDoctor] = await pool.query('SELECT * FROM Stan_Doctor WHERE doctor_id = ?', [result.insertId]);

        res.status(201).json({
            success: true,
            message: "Doctor created successfully",
            data: newDoctor[0]
        });

    } catch (error) {
        console.error('Error creating doctor:', error);
        res.status(500).json({
            success: false,
            message: "Error creating doctor",
            error: error.message
        });
    }
});

// PUT - Update doctor
app.put("/api/doctors/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        // Check if doctor exists
        const [existing] = await pool.query('SELECT * FROM Stan_Doctor WHERE doctor_id = ?', [id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        // Remove fields that shouldn't be updated
        delete updateData.doctor_id;
        delete updateData.doctor_punchDate;
        delete updateData.created_at;

        // Build dynamic update query
        const fields = Object.keys(updateData);
        if (fields.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No fields to update"
            });
        }

        const setClause = fields.map(field => `${field} = ?`).join(', ');
        const values = [...Object.values(updateData), id];

        await pool.query(`UPDATE Stan_Doctor SET ${setClause} WHERE doctor_id = ?`, values);

        // Fetch updated doctor
        const [updatedDoctor] = await pool.query('SELECT * FROM Stan_Doctor WHERE doctor_id = ?', [id]);

        res.status(200).json({
            success: true,
            message: "Doctor updated successfully",
            data: updatedDoctor[0]
        });

    } catch (error) {
        console.error('Error updating doctor:', error);
        res.status(500).json({
            success: false,
            message: "Error updating doctor",
            error: error.message
        });
    }
});

// DELETE doctor
app.delete("/api/doctors/:id", async (req, res) => {
    try {
        const { id } = req.params;

        // Check if doctor exists
        const [existing] = await pool.query('SELECT * FROM Stan_Doctor WHERE doctor_id = ?', [id]);
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        await pool.query('DELETE FROM Stan_Doctor WHERE doctor_id = ?', [id]);

        res.status(200).json({
            success: true,
            message: "Doctor deleted successfully"
        });

    } catch (error) {
        console.error('Error deleting doctor:', error);
        res.status(500).json({
            success: false,
            message: "Error deleting doctor",
            error: error.message
        });
    }
});

// GET doctors by speciality
app.get("/api/doctors/speciality/:speciality", async (req, res) => {
    try {
        const { speciality } = req.params;
        const [doctors] = await pool.query(
            'SELECT * FROM Stan_Doctor WHERE doctor_Speciality LIKE ?',
            [`%${speciality}%`]
        );

        res.status(200).json({
            success: true,
            count: doctors.length,
            data: doctors
        });
    } catch (error) {
        console.error('Error fetching doctors by speciality:', error);
        res.status(500).json({
            success: false,
            message: "Error fetching doctors",
            error: error.message
        });
    }
});

// GET doctors by location
app.get("/api/doctors/location/:location", async (req, res) => {
    try {
        const { location } = req.params;
        const [doctors] = await pool.query(
            'SELECT * FROM Stan_Doctor WHERE doctor_Location LIKE ? OR doctor_city LIKE ?',
            [`%${location}%`, `%${location}%`]
        );

        res.status(200).json({
            success: true,
            count: doctors.length,
            data: doctors
        });
    } catch (error) {
        console.error('Error fetching doctors by location:', error);
        res.status(500).json({
            success: false,
            message: "Error fetching doctors",
            error: error.message
        });
    }
});

// GET active doctors only
app.get("/api/doctors/status/active", async (req, res) => {
    try {
        const [doctors] = await pool.query(
            'SELECT * FROM Stan_Doctor WHERE doctor_status = "Active"'
        );

        res.status(200).json({
            success: true,
            count: doctors.length,
            data: doctors
        });
    } catch (error) {
        console.error('Error fetching active doctors:', error);
        res.status(500).json({
            success: false,
            message: "Error fetching doctors",
            error: error.message
        });
    }
});

// ==================== ERROR HANDLERS ====================

// 404 handler for undefined routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
        path: req.path
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        message: "Internal server error",
        error: err.message
    });
});

// ==================== START SERVER ====================

app.listen(port, () => {
    console.log(`🚀 Server is running on http://localhost:${port}`);
    console.log(`📋 API Documentation available at http://localhost:${port}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    pool.end();
    process.exit(0);
});