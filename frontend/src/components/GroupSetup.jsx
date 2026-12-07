
// import { useState } from "react";
import { useState, useRef, useEffect} from "react";

function GroupSetup({ tripName, setTripName, members, setMembers ,  onRemoveMember}) 
{
    const [memberName, setMemberName] = useState("");
    const memberInputRef = useRef(null);
    const [isMemberStepActive, setIsMemberStepActive] = useState(false);
    
    useEffect(() => {
        if (isMemberStepActive) {
            memberInputRef.current.focus();
        }
        }, [isMemberStepActive]);

    function handleAddMember() {
        if (memberName.trim() === "" || members.length >= 6) {
            return;
        }

        setMembers([...members, memberName.trim()]);
        setMemberName("");
        memberInputRef.current.focus();
    }

    function handleRemoveMember(indexToRemove) {
    const memberToRemove = members[indexToRemove];

    onRemoveMember(memberToRemove);
    }
    
    return (
        <div>
            <h2>Create Your Trip Group</h2>

            <input
                
                type="text"
                placeholder="Enter trip name"
                value={tripName}
                className={isMemberStepActive ? "trip-name-highlight" : ""}
                onChange={(event) => {
                    setTripName(event.target.value);
                    setIsMemberStepActive(false);
                }}
                onKeyDown={(event) => {
                    if (event.key === "Enter") {
                        event.preventDefault();

                        if (tripName.trim() !== "") {
                            setTripName(tripName.trim().toUpperCase());
                            setIsMemberStepActive(true);
                        }
                    }
                }}
            />

            <h3 className={isMemberStepActive ? "active-heading" : ""}>
                Add Members
            </h3>

            <div class="member-input-group">

                <input
                    ref={memberInputRef}
                    type="text"
                    placeholder="Enter member name"
                    value={memberName}
                    onChange={(event) => setMemberName(event.target.value)}
                    onKeyDown={(event) => {if (event.key === "Enter") {
                            event.preventDefault();
                            handleAddMember();
                    }
                    }}
                />

                <button
                    onClick={handleAddMember}
                    disabled={members.length >= 6|| memberName==""}
                >
                   +Add
                </button>

            </div>

            <p>Members: {members.length}/6</p>

            <h3>Group Members</h3>

            <ul className="members-list">
                {members.map((member, index) => (
                    <li key={index}>
                        {member}
                        <button onClick={() => handleRemoveMember(index)}>
                            -
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default GroupSetup;
