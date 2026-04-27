// data/tables.js

export const visitors = [
 {id:1, name:"Alex Turner", entry_time:"19:30", exit_time:"21:00"},
 {id:2, name:"Maya Patel", entry_time:"20:10", exit_time:"22:30"},
 {id:3, name:"John Kim", entry_time:"19:50", exit_time:"22:15"},
 {id:4, name:"Sara Ali", entry_time:"18:30", exit_time:"20:30"}
];

export const staff = [
 {id:1, name:"Emma Carter", role:"Curator"},
 {id:2, name:"David Lee", role:"Security"},
 {id:3, name:"Liam Brown", role:"Manager"}
];

export const accessLogs = [
 {staff_id:1, room:"artifact_room", time:"22:12"},
 {staff_id:2, room:"storage", time:"21:30"}
];

export const cameraLogs = [

{camera_id:101, location:"lobby", status:"active"},
{camera_id:102, location:"artifact_room", status:"active"},
{camera_id:103, location:"storage", status:"offline"}

];