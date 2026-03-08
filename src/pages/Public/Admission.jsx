import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Admission = () => {

  // ===== DROPDOWN DATA =====

  const languages = [
    "URDU","ENGLISH","ARABIC","HINDI","FRENCH","SPANISH","TURKISH","BENGALI"
  ];

  const courses = [
    "Qaida",
    "Basic Quran Reading",
    "Quran Reading",
    "Quran with Urdu Translation",
    "Nazra + Hifz Program",
    "Hifz Revision",
    "Tafseer e Quran (Male)",
    "Tafseer e Quran (Female)",
    "Seerah e Nabvi",
    "Adults Quran",
    "Fiqh for Daily Life"
  ];

  const professions = [
    "Student","Teacher","Doctor","Engineer","IT Professional","Business Owner",
    "Freelancer","Government Employee","Private Job","Housewife","Retired","Other"
  ];

  const mobileCodes = [
    "+1","+44","+92","+91","+971","+966","+61","+81","+49","+33","+39","+90","+880","+27"
  ];

  const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

  // ===== 24H TIME SLOTS (30 MIN) =====

  const timeSlots = [];

  for(let h=0; h<24; h++){
    timeSlots.push(`${String(h).padStart(2,"0")}:00`);
    timeSlots.push(`${String(h).padStart(2,"0")}:30`);
  }

  // ===== STATE =====

  const [formData,setFormData]=useState({
    firstName:"",
    lastName:"",
    fatherName:"",
    gender:"",
    dob:"",
    email:"",
    country:"",
    state:"",
    city:"",
    whatsapp:"",
    mobileCode:"+92",
    mobile:"",
    address:"",
    language:[],
    course:"",
    timeRequested:"",
    profession:"",
    classDays:[]
  });

  const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value});
  };

  const handleLanguageChange=(e)=>{
    const options=[...e.target.selectedOptions].map(o=>o.value);
    setFormData({...formData,language:options});
  };

  const handleDayChange=(day)=>{
    const exists=formData.classDays.includes(day);

    setFormData({
      ...formData,
      classDays: exists
        ? formData.classDays.filter(d=>d!==day)
        : [...formData.classDays,day]
    });
  };

  return(

    <div style={{padding:"30px"}}>

      <h2>Student Info</h2>

      <input name="firstName" placeholder="First Name" onChange={handleChange}/>
      <input name="lastName" placeholder="Last Name" onChange={handleChange}/>
      <input name="fatherName" placeholder="Father Name" onChange={handleChange}/>

      <select name="gender" onChange={handleChange}>
        <option>Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <input type="date" name="dob" onChange={handleChange}/>
      <input name="email" placeholder="Email" onChange={handleChange}/>

      <h2>Personal Info</h2>

      <input name="country" placeholder="Country" onChange={handleChange}/>
      <input name="state" placeholder="State" onChange={handleChange}/>
      <input name="city" placeholder="City" onChange={handleChange}/>

      <input name="whatsapp" placeholder="Whatsapp" onChange={handleChange}/>

      <div style={{display:"flex",gap:"10px"}}>

        <select name="mobileCode" onChange={handleChange}>
          {mobileCodes.map(code=>(
            <option key={code}>{code}</option>
          ))}
        </select>

        <input name="mobile" placeholder="Mobile Number" onChange={handleChange}/>

      </div>

      <input name="address" placeholder="Address" onChange={handleChange}/>

      <h2>Subject & Timing</h2>

      {/* MULTIPLE LANGUAGE */}

      <select multiple onChange={handleLanguageChange}>
        {languages.map(l=>(
          <option key={l}>{l}</option>
        ))}
      </select>

      {/* COURSES */}

      <select name="course" onChange={handleChange}>
        <option>Select Course</option>
        {courses.map(c=>(
          <option key={c}>{c}</option>
        ))}
      </select>

      {/* TIME SLOTS */}

      <select name="timeRequested" onChange={handleChange}>
        <option>Select Time</option>
        {timeSlots.map(t=>(
          <option key={t}>{t}</option>
        ))}
      </select>

      {/* PROFESSION */}

      <select name="profession" onChange={handleChange}>
        <option>Select Profession</option>
        {professions.map(p=>(
          <option key={p}>{p}</option>
        ))}
      </select>

      {/* CLASS DAYS */}

      <div style={{marginTop:"20px"}}>

        {days.map(day=>(
          <label key={day} style={{marginRight:"10px"}}>

            <input
              type="checkbox"
              checked={formData.classDays.includes(day)}
              onChange={()=>handleDayChange(day)}
            />

            {day}

          </label>
        ))}

      </div>

      <br/>

      <button>Create</button>

    </div>

  );

};

export default Admission;