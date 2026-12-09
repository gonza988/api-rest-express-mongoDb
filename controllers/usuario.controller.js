const Usuario =require("../models/usuario.models");

exports.crearUsuario = async (req,res)=>{
try{
    const nuevoUsuario = await Usuario.create(req.body);
    res.status(201).json(nuevoUsuario);
}catch(error){
    res.status(400).json({message: error.message});
}
};

//obtener datos
exports.obtenerUsuarios = async (req,res)=>{
    try{
        const usuarios = await Usuario.find();
        res.status(200).json(usuarios);
    }catch(error){
        res.status(500).json({message: error.message});
    }
};
//OBTENER POR ID
exports.obtenerUsuarioPorId = async (req,res)=>{
    try{ const usuario = await Usuario.findById(req.params.id);
        if(!usuario){
            return res.status(404).json({message: "Usuario no encontrado"});
        }
        res.status(200).json(usuario);
    }catch(error){
        res.status(500).json({message: error.message});
    }
};
//ACTUALIZAR
exports.actualizarUsuario = async (req,res)=>{
    try{
        const usuarioActualizado = await Usuario.findByIdAndUpdate(req.params.id, req.body,
            {new: true});
        if(!usuarioActualizado){
            return res.status(404).json({message: "Usuario no encontrado"});
        }
        res.status(200).json(usuarioActualizado);
    }catch(error){
        res.status(500).json({message: error.message});
    }
};
//ELIMINAR
exports.eliminarUsuario = async (req,res)=>{
    try{
        const usuarioEliminado = await Usuario.findByIdAndDelete(req.params.id);
        if(!usuarioEliminado){
            return res.status(404).json({message: "Usuario no encontrado"});
        }
        res.status(200).json({message: "Usuario eliminado"});
    }catch(error){
        res.status(500).json({message: error.message});
    }
};