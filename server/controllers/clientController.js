const Client = require('../models/Client');

exports.getClients = async (req, res, next) => {
  try {
    const { search } = req.query;
    let query = { status: 'active' };
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }
    const clients = await Client.find(query).sort({ orderIndex: 1, createdAt: -1 });
    res.json({ success: true, count: clients.length, clients });
  } catch (error) {
    next(error);
  }
};

exports.createClient = async (req, res, next) => {
  try {
    const client = await Client.create(req.body);
    res.status(201).json({ success: true, client });
  } catch (error) {
    next(error);
  }
};

exports.updateClient = async (req, res, next) => {
  try {
    const client = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, client });
  } catch (error) {
    next(error);
  }
};

exports.deleteClient = async (req, res, next) => {
  try {
    await Client.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Client partner record deleted' });
  } catch (error) {
    next(error);
  }
};
