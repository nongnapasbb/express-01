import { Schema, model } from "mongoose";

const memberSchema = new Schema({
    name: {type: String, required:true},
    lastname: {type: String, required:true},
    position: {type: String, required:true},
});

export const MemberModel = model("Member", memberSchema);
