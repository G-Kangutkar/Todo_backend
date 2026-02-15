import supabase from "../config/supabase.config.js";

export const addTodos = async(req,res )=>{
    try {
      const {title,description,status,priority} = req.body;

    if(!title || !status || !priority){
        return res.status(400).json({
            message:"Title, Status and priority are required field"
        })
    }
    const payload = {
        title, description,status,priority:priority??'Medium',user_id:req.user.id
    }
    const {data, error} = await supabase
    .from('users_todos').insert([payload]).select()

    if(error){
        return res.status(400).json({
            status:false,
            error: error.message
        })
    }
    res.status(201).json({
        status:true,
        message:"Todos are created successfully!",
        data
    })  
    } catch (error) {
        res.status(500).json({
            status:false,
            error: error.message
        })
    }
    

}

export const getTodos = async(req,res)=>{
    try {
        const {data,error} = await supabase
        .from('users_todos').select().eq('user_id',req.user.id)

        if(error){
        return res.status(400).json({
            status:false,
            error: error.message
        })
    }
    if(!data || data.length === 0){
        return res.status(404).json({
            error:"Todos of this user are not found"
        })
    }
    res.status(200).json({
        status:true,
        message:"Todos are fetched successfully!",
        data
    }) 
    } catch (error) {
        res.status(500).json({
            status:false,
            error: error.message
        })
    }
}

export const updateTodo = async(req,res)=>{
    try {
        const {title, description, priority} = req.body;
        const {id} = req.params;

        const {data,error} = await supabase
        .from('users_todos').update({title, description, priority}).eq('id',id).eq('user_id',req.user.id).select()
        if(error){
        return res.status(400).json({
            status:false,
            error: error.message
        })
    }
    res.status(200).json({
        status:true,
        message:"Todos are updated successfully!",
        data
    }) 
    } catch (error) {
        res.status(500).json({
            status:false,
            error: error.message
        })
    }
}

export const deleteTodo = async (req,res)=>{
    try {
        const {id} = req.params;
        const {data,error} = await supabase
        .from('users_todos').delete().eq('id',id).eq('user_id',req.user.id).select()

        if(error){
        return res.status(400).json({
            status:false,
            error: error.message
        })
    }
     if(!data || data.length === 0){
            return res.status(404).json({error:"Todo not found"})
        }
    res.status(200).json({
        status:true,
        message:"Todos are deleted successfully!"
    })
    } catch (error) {
        res.status(500).json({
            status:false,
            error: error.message
        })
    }
}