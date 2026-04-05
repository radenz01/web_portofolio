import profile from "../assets/profile.png";

const About = () => {
  return (
    <section className="about">
      {/* FOTO */}
      <div className="about-image">
        <img src={profile} alt="profile" />
      </div>

      {/* TEKS */}
      <div className="about-text">
        <h1 className="about-title">
          <span className="about-text-white">About</span>{" "}
          <span className="about-text-blue">Me</span>
        </h1>

        <p>
          Saya adalah mahasiswa Teknik Komputer yang memiliki minat dalam 
          pengembangan website modern dan desain UI/UX.
        </p>

        <h3 className="biodata-title">Biodata</h3>
        <table className="biodata-table">
          <tbody>
            <tr>
              <th>Nama</th>
              <td>Fais Cahyo</td>
            </tr>
            <tr>
              <th>NIM</th>
              <td>2023XXXX</td>
            </tr>
            <tr>
              <th>Jurusan</th>
              <td>Teknik Komputer</td>
            </tr>
            <tr>
              <th>Email</th>
              <td>faisCahyo@email.com</td>
            </tr>
          </tbody>
        </table>

        <h3 className="skills-title">Skills</h3>
        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
        </div>
      </div>
    </section>
  );
};

export default About;