import axios from "axios";

function UploadQuestions() {

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/upload/questions",
        formData
      );

      alert(res.data.message);
    } catch (err) {
      alert("Question upload failed");
    }
  };
  

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Upload Question Paper</h1>

      <div className="admin-grid">
        <div className="admin-card">
          <h2>Select Excel File</h2>
          <p>Upload question paper (.xlsx)</p>

          <input type="file" onChange={handleUpload} />
        </div>
      </div>
    </div>
  );
}

export default UploadQuestions;