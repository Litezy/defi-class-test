// Ignition module for StudentContract deployment

import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const StudentModule = buildModule("StudentModule", (m) => {

  // Deploy StudentContract (no constructor params)
  const studentContract = m.contract("StudentContract");

  return { studentContract };
});

export default StudentModule;
