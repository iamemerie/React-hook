import React from 'react'


class App extends React.Component {
  state = {
    person: {
      fullName: 'Chukwuemerie C',
      bio: "I'm a 25-year-old developer",
      imgSrc: "https://avatars.githubusercontent.com/u/183940696?v=4",
      profession: 'Software Developer'
    },
    shows: false, /*a boolean to control the visibility of the profile information*/
  }   /*The state contains a person object with properties fullName, bio, imgSrc, and profession. It also has a shows property initialized to false, which will be used to toggle the visibility of the profile information.*/

  render() {
    const handleclick = () => {
      this.setState({
        shows: !this.state.shows
      });
    };
    const { shows } = this.state; /*destructuring the state to get the shows property*/

    return (
      <div>
        <button onClick={handleclick}>Toggle</button>
        {shows && (
          <div>
            <h1>{this.state.person.fullName}</h1>
            <p>{this.state.person.bio}</p>
            <p>{this.state.person.profession}</p>
            <img src={this.state.person.imgSrc} alt="Profile" />
          </div>
        )}
      </div>
    )
  }
}
}

export default App
