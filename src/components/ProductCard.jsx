import '../style.css'
function CompanyTable({ companyData }) {
  return (
    <table>
      <thead>
        <tr>
          <th>image</th>
          <th>name</th>
          <th>price</th>
          <th>description</th>
        </tr>
      </thead>
      
      <tbody>
        {companyData.map((company) => (
          <tr key={company.id}>
            <td><img 
                src={company.image} 
                alt={company.company} 
                width="100" 
              /></td>
            <td>{company.name}</td>
            <td>{company.price}</td>
            <td>{company.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default CompanyTable;
