import { useLocation } from "react-router-dom";

const AdmissionSuccess = () => {

  const { state } = useLocation();

  if(!state) return <h2>No Data Found</h2>;

  return (

    <div style={{padding:"40px"}}>

      <h1>Student Confirmation</h1>

      <p><b>App ID:</b> {state.appId}</p>

      <p><b>First Name:</b> {state.firstName}</p>
      <p><b>Last Name:</b> {state.lastName}</p>
      <p><b>Father Name:</b> {state.fatherName}</p>

      <p><b>Email:</b> {state.email}</p>
      <p><b>Country:</b> {state.country}</p>
      <p><b>City:</b> {state.city}</p>

      <p><b>Course:</b> {state.course}</p>
      <p><b>Language:</b> {state.language?.join(", ")}</p>

      <p><b>Class Days:</b> {state.classDays.join(", ")}</p>

      <h3 style={{color:"green"}}>Application Submitted Successfully</h3>

    </div>

  );

};

export default AdmissionSuccess;