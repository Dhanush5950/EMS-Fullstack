import './App.css';

import HeaderComponent from './component/HeaderComponent';
import ListEmployeeComponent from './component/ListEmployeeComponent';
import EmployeeComponent from './component/EmployeeComponent';
import FooterComponent from './component/FooterComponent';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          {/* Home Route: http://localhost:3000 */}
          <Route path="/" element={<ListEmployeeComponent />} />

          {/* Employee List Route: http://localhost:3000/employees */}
          <Route path="/employees" element={<ListEmployeeComponent />} />

          {/* Add Employee Route: http://localhost:3000/add-employee */}
          <Route path="/add-employee" element={<EmployeeComponent />} />
          
          {/* Update Employee Route: http://localhost:3000/update-employee/:id */}
          <Route path="/update-employee/:id" element={<EmployeeComponent />} />

           {/* Update Employee Route: http://localhost:3000/delete-employee/:id */}
           <Route path="/delete-employee/:id" element={<EmployeeComponent />} />
        </Routes>
        <FooterComponent />
      </BrowserRouter>
    </>
  );
}

export default App;
