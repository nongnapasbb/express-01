import { MemberModel } from "../../../models/memberModel.js";


let members = [];

//get
export const getMembers = async (req, res) => {
  try {
    const members = await MemberModel.find();
    res.status(200).json({
      error: false,
      members,
      message: "Members fetched successfully",
    })
  } catch (err) {
    next(err);
  }
};

//post
export const createMember = (req, res) => {
  const { name, lastname, position } = req.body;

  // Example: Save the post to a data store
  const newMember = {
    id: String(members.length + 1),
    name: name,
    lastname: lastname,
    position: position,
  };

  members.push(newMember);

  res.status(201).json(newMember);
}

//delete
export const deleteMember = (req, res) => {
  const memberId = req.params.id;

  const memberIndex = members.findIndex((member) => member.id === memberId);

  if (memberIndex !== -1) {
    members.splice(memberIndex, 1);

    res.status(200).send(`Member with ID ${memberId} deleted successfully.`);
  } else {
    res.status(404).send("Member not found.");
  }
}

//put
export const updateMember = (req, res) => {
  const memberId = req.params.id;
  const { name, lastname, position } = req.body;

  const member = members.find((m) => m.id === memberId);

  if (member) {
    if (name !== undefined) member.name = name;
    if (lastname !== undefined) member.lastname = lastname;
    if (position !== undefined) member.position = position;

    res.status(200).json(member);
  } else {
    res.status(404).send("Member not found.");
  }
}