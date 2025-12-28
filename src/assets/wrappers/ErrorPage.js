import styled from 'styled-components';

const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  text-align: center;
  align-items: center;

  img{
    width: 90vh;
    max-width:600px;
    display: block;
    margin-bottom: 2rem;
    margin-top: -3rem;
  }

  h3{
    margin-top: 0%.5rem;
  }
  p{
    color: var(--grey-400);
    margin-bottom: 1rem;
    margin-top: 0.5rem;
    line-height: 1.5;

  }

  a{
    color: var(--primary-500);
    text-transform: capitalize;
  }
`;

export default Wrapper;
