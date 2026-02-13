// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract StudentContract {

    address public owner;

    constructor() {
        owner = msg.sender;
    }

    // ---------------- STRUCT ----------------
    struct Student {
        string name;
        uint age;
        bool present;
    }

    // ---------------- STATE VARIABLE ----------------
    Student[] public students;

    // ---------------- EVENTS ----------------
    event StudentAdded(string name, uint age, bool present);
    event AttendanceUpdated(uint index, bool present);

    // ---------------- ADD STUDENT ----------------
    function addStudent(
        string memory _name,
        uint _age
    ) public {

        Student memory newStudent = Student({
            name: _name,
            age: _age,
            present: false
        });

        students.push(newStudent);

        emit StudentAdded(_name, _age, false);
    }

    // ---------------- UPDATE ATTENDANCE ----------------
    function updateAttendance(
        uint _index,
        bool _present
    ) public {

        require(_index < students.length, "Invalid student index");

        students[_index].present = _present;

        emit AttendanceUpdated(_index, _present);
    }

    // ---------------- VIEW STUDENT COUNT ----------------
    function getStudentCount() public view returns (uint) {
        return students.length;
    }
}
