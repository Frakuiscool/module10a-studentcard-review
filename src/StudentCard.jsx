// StudentCard.jsx
//
// This component displays a single student's profile card. It shows a
// circular photo, name, major, and year right away, and includes a
// button that lets the user toggle a short bio open or closed. All of
// the student's info (name, major, year, bio, photo) is passed IN from
// the parent component (App.jsx) as props, while whether the bio is
// currently visible is tracked INSIDE this component using state.
//
// NOTE: this file calls React.useState() below but never imports React
// anywhere in the file. As written, this will throw a
// "React is not defined" error when the app actually runs. Left as-is
// per instructions not to modify the given code — flagging it here as
// something to be aware of rather than fixing it directly.

// "props" is a single object React passes into every component,
// containing whatever attributes were set on it in the parent
// (see App.jsx, where name="Emily Carter", major="Computer Science", etc.
// are all passed in as attributes on <StudentCard ... />).
import { useState } from 'react';
function StudentCard(props) {
  // Instead of writing props.name, props.major, etc. everywhere below,
  // this line "destructures" the props object into separate variables
  // up front, one for each piece of data this component needs.
  const { name, major, year, bio, imageUrl } = props;

  // This is the component's STATE. Unlike props, which come from outside
  // and can't be changed by this component, state is local data that
  // THIS component owns and can update itself.
  //
  // React.useState(false) does two things:
  //   1. Sets the starting value of the state to false (bio hidden by default)
  //   2. Returns an array with exactly two items:
  //      - showBio: the current value of the state
  //      - setShowBio: a function used to update that value
  // Whenever setShowBio is called, React automatically re-renders this
  // component with the new value of showBio. (useState is a React "hook,"
  // a special kind of function that lets a plain function component
  // remember information between renders, which normal variables can't do.)
  const [showBio, setShowBio] = useState(false);

  // This is the function that runs when the button is clicked.
  // It flips showBio to the opposite of whatever it currently is
  // (true becomes false, false becomes true) using the logical NOT (!)
  // operator, then hands that new value to setShowBio to trigger a
  // re-render with the bio shown/hidden accordingly.
  const toggleBio = () => {
    setShowBio(!showBio);
  };

  // Everything below is what actually gets displayed. This is a single
  // JSX element (an outer <div>) containing all the card's content,
  // styled entirely with inline style={{ }} objects.
  return (
    <div style={{
      maxWidth: '350px',
      padding: '20px',
      border: '1px solid #ccc',
      borderRadius: '12px',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center',
      margin: '20px auto',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
    }}>
      {/* The student's photo. imageUrl and name both come from props,
          passed in directly from App.jsx. objectFit: 'cover' keeps the
          photo from stretching, and borderRadius: '50%' makes it circular. */}
      <img
        src={imageUrl}
        alt={name + "'s profile"}
        style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', marginBottom: '12px' }}
      />

      {/* Displays the student's name (a prop) inside curly braces, which
          tells JSX to insert the actual value of the variable rather than
          the literal text "name". */}
      <h2 style={{ margin: '0', fontSize: '22px' }}>{name}</h2>

      {/* Displays major and year together (both props), separated by an
          en dash for readability. */}
      <p style={{ margin: '4px 0', fontSize: '16px' }}>{major} – {year}</p>

      {/* The toggle button. onClick={toggleBio} wires up the click handler
          defined above — every click flips the showBio state.
          The button's own label changes based on the current state value:
          a ternary expression (condition ? ifTrue : ifFalse) picks which
          text to show, so it reads "Show Bio" when hidden and "Hide Bio"
          once the bio is visible. */}
      <button onClick={toggleBio} style={{
        marginTop: '12px',
        padding: '8px 16px',
        fontSize: '14px',
        borderRadius: '6px',
        border: 'none',
        cursor: 'pointer',
        backgroundColor: '#007BFF',
        color: 'white'
      }}>
        {showBio ? 'Hide Bio' : 'Show Bio'}
      </button>

      {/* Conditional rendering: the && operator here means "only render
          the <p> if showBio is true." When showBio is false, the
          expression short-circuits and nothing is rendered at all —
          this is how the bio actually gets hidden/shown based on state. */}
      {showBio && <p style={{ marginTop: '16px', fontSize: '14px' }}>{bio}</p>}
    </div>
  );
}

export default StudentCard;
