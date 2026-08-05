const Client = require('../models/Client');

exports.getClients = async (req, res, next) => {
  try {
    const { search } = req.query;
    let allClients = await Client.find({});
    if (search) {
      const rx = new RegExp(search, 'i');
      allClients = allClients.filter(c => rx.test(c.name) || rx.test(c.location));
    }
    res.json({ success: true, count: allClients.length, clients: allClients });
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
