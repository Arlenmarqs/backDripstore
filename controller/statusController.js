import * as statusRepository from "../repository/statusRepository.js"
import express from "express"

export const index = async (req , res ) => {
    try{
         const index = await statusRepository.index()
         
         res.status(200).send(index.rows)
    } catch (error) {
        res.status(500).send("deu ruim")
    }
}

export const show = async (req , res ) => {
    try{
        let {id} = req.params
         const data = await statusRepository.show(id) 
         res.status(200).send(data.rows)
    } catch (error) {
        res.status(500).send("deu ruim")
    }
}

export const create = async (req, res) => {
    try {
        const {name} = req.body;

        const result = await statusRepository.create(name);
        res.status(201).send(result.rows);

    } catch (error) {
        res.status(500).send("deu ruim");
    }
};

export const update = async (req, res) => {
    try {
        const {id} = req.params;
        const {name} = req.body;
        const updatedStatus = await statusRepository.update(id, name);
        res.status(200).send(updatedStatus.rows);
    } catch (error) {
        res.status(500).send("deu ruim");
    }
}

export const remove = async (req, res) => {
    try {
        const {id} = req.params;    
        await statusRepository.remove(id);
        res.status(204).send("ta excluido chapa");
    } catch (error) {
        res.status(500).send("deu ruim");
    }       
}

