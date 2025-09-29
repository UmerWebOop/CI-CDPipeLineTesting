import React, { useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import "./SearchComponent.css";

type FilterOption = {
  field: string;
  operator: string;
  value: string;
};


type SearchProps = {
  fields: { field: string; operator: string; value: string }[],
  modalhandler:(mode: 'New' | 'Edit' | 'View')=>void;
};


const SearchComponent: React.FC<SearchProps> = ({modalhandler}) => {

  const [filters, setFilters] = useState<FilterOption[]>([]);
  const [selectedField, setSelectedField] = useState("");
  const [selectedOperator, setSelectedOperator] = useState("=");
  const [filterValue, setFilterValue] = useState("");

  const addFilter = () => {
    if (selectedField && filterValue) {
      setFilters([...filters, { field: selectedField, operator: selectedOperator, value: filterValue }]);
      setFilterValue("");
    }
  };

  const removeFilter = (index: number) => {
    setFilters(filters.filter((_, i) => i !== index));
  };

  return (
    <div className="container mt-3" style={{padding:'0px',maxWidth:'100%',width:'100%'}}>
      {/* Search Bar */}
      <div className="card p-3 shadow-sm" style={{ borderRadius:'4px'}}>
        <Row className="align-items-center">
          {/* Dropdown for selecting field */}
          <Col md={3}>
            <Form.Select value={selectedField} onChange={(e) => setSelectedField(e.target.value)}>
              <option value="">Select Filter</option>
              <option value="CustomerReturnNo">Customer Return No</option>
              <option value="Email">Email</option>
            </Form.Select>
          </Col>

          {/* Dropdown for selecting operator */}
          <Col md={1}>
            <Form.Select value={selectedOperator} onChange={(e) => setSelectedOperator(e.target.value)}>
              <option value="=">=</option>
              <option value=">">{">"}</option>
              <option value="<">{"<"}</option>
              <option value="like">{"Like"}</option>
            </Form.Select>
          </Col>

          {/* Input field for filter value */}
          <Col md={2}>
            <Form.Control
              type="text"
              value={filterValue}
              placeholder="Enter Value"
              onChange={(e) => setFilterValue(e.target.value)}
            />
          </Col>

          <Col md={3}>
            <Button variant="primary" onClick={addFilter}>➕</Button>
            <Button variant="primary" style={{marginLeft:"5px"}} >🔍 Search</Button>
          </Col>

          <Col md={3} className="">
            
          <Button variant="primary" className="mr-4" style={{marginLeft:"5px"}}>Import</Button>
          <Button variant="primary" className="mr-4" style={{marginLeft:"5px"}} onClick={()=> modalhandler('New')} > New</Button>
          </Col>
        </Row>

        <div className="mt-3">
          {filters.map((filter, index) => (
            <span key={index} className="badge bg-info me-2 p-2">
              {filter.field} {filter.operator} {filter.value}
              <i  className="text-white ms-2 p-0 btn-sm" style={{cursor:"pointer"}} onClick={() => removeFilter(index)}>×</i>
            </span>
          ))}
        </div>

        {/* Order By & Limit */}
        <div className="mt-3">
          {/* <span className="badge bg-primary me-2 p-2">OrderByDesc = CustomerReturnNo ✖</span>
          <span className="badge bg-success p-2">Limit = 100 ✖</span> */}
        </div>
      </div>
    </div>
  );
};

export default SearchComponent;
