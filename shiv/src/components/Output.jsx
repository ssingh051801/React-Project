function Output() {
  return (
    <>
      <div className="output_data">
        <table class="table">
          <tbody>
            <tr>
              <td scope="row">Buy Milk</td>
              <td>4/2/2078</td>
              <td>
                <button type="button" class="btn btn-danger">
                  Delete
                </button>
              </td>
            </tr>
            <tr>
              <td scope="row">Go to college</td>
              <td>1/2/2000</td>
              <td>
                <button type="button" class="btn btn-danger">
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
export default Output;
