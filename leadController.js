const Lead = require('../models/Lead');

// @desc    Get all leads
// @route   GET /api/leads
// @access  Public
const getLeads = async (req, res) => {
    try {
        const leads = await Lead.find().sort({ createdAt: -1 });
        res.status(200).json(leads);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new lead
// @route   POST /api/leads
// @access  Public
const createLead = async (req, res) => {
    try {
        const { name, email, source } = req.body;

        if (!name || !email || !source) {
            return res.status(400).json({ message: 'Please provide name, email and source' });
        }

        const lead = await Lead.create({
            name,
            email,
            source,
        });

        res.status(201).json(lead);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update lead status or notes
// @route   PUT /api/leads/:id
// @access  Public
const updateLead = async (req, res) => {
    try {
        const { status, notes } = req.body;
        const { id } = req.params;

        const lead = await Lead.findById(id);

        if (!lead) {
            return res.status(404).json({ message: 'Lead not found' });
        }

        if (status) lead.status = status;
        if (notes !== undefined) lead.notes = notes; // Allow empty string for notes

        const updatedLead = await lead.save();

        res.status(200).json(updatedLead);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a lead (optional, but good to have)
// @route   DELETE /api/leads/:id
// @access  Public
const deleteLead = async (req, res) => {
    try {
        const { id } = req.params;

        const lead = await Lead.findById(id);

        if (!lead) {
            return res.status(404).json({ message: 'Lead not found' });
        }

        await lead.deleteOne();

        res.status(200).json({ message: 'Lead removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getLeads,
    createLead,
    updateLead,
    deleteLead
};
