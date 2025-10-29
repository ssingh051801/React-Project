function Input(){
    return(
        <>
        <div className="input_data">
            <table class="table">
              <tbody>
                <tr>
                  <td>
                    <input type="text"  placeholder="Enter Todo Here"/>
                  </td>
                  <td>
                    <input type="date" />
                  </td>
                  <td>
                  <button type="button" class="btn btn-primary">Add</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
    )
}
export default Input