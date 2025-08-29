import Resource from '../models/Resource.js';

//api/resources
//post/api/resources
export const createResource = async ( req, res ) => {
  try {
    const { name, description } = req.body;

    if(req.user.role !=='admin') {
      return res.status(403).json({ message: 'Only admin can create resource' });
    }

    if(!name) {
      return res.status(400).json({ message: 'Name is required' });
    }

    const resource = new Resource({ name, description });
    await resource.save();

    return res.status(201).json({
      message: 'Resource created successfully',
      id: resource._id,
      name: resource.name,
      description: resource.description
    });

  } catch(err) {
    console.log('Resource creating error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

//get/api/resources
export const getResources = async ( req, res ) => {
  try {
    const resources = await Resource.find()
    .sort({ createdAt: -1});

    if(!resources || resources.length === 0) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    res.json(resources);
  } catch(err) {
    console.error('Get all resources error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

//api/getResourceById
//get/api/resources/:id
export const getResourceById = async ( req, res ) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if(!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    res.json(resource);
  } catch(err) {
    console.log('Get single resource error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

//api/updateResource
//put/api/resources/:id
export const updateResource = async (req, res ) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if(!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    if(req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only admin can update resource' });
    }

    const { name, description } = req.body;

    if (name) resource.name = name;
    if (description) resource.description = description;

    const updatedResource = await resource.save();
    res.json({
      message: 'Resource updated successfully',
      resource: updatedResource,
    });

  } catch(err) {
    console.error('Resource updating error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

//delete/resource
//delete/api/resources/:id
export const deleteResource = async ( req, res ) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if(!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    if(req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only admin can delete resource' });
    }

    await resource.deleteOne();
    res.json({ message: 'Resource deleted successfully' });
  } catch(err) {
    console.error('Resource deleted error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};