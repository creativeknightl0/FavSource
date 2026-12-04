import {useState, useEffect} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import Navbar from '../../components/Navbar';
import axios from 'axios';
import Editor from '../../components/Editor';

export default function EditNotePage() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState([]);
    const navigate = useNavigate();
    const params = useParams();
    const id = params.id;
    let paragraph = '';
    let blockquote = '';
    let codeBlock = ''; 
    let h1 = ''; 
    let h2 = ''; 
    let h3 = ''; 
    let h4 = ''; 
    let h5 = ''; 
    let h6 = '';
    let bold = '';
    let italic = '';
    let strike = '';
    let code = '';
    let bulletList = [];
    let orderedList = [];
    let taskList = [];
    let horizontalRule = false;
    let hardBreak = false;
    let contentArr = [];

    console.log('description: ' + JSON.stringify(description));

    useEffect(() => {
        const fetchInitialFunc = async() => {
            const fetchInitialData = await axios.get(`http://localhost:3000/notes/${id}`);
            const data = fetchInitialData.data;
            setTitle(data.title);
            setDescription(data.description);
        }
        fetchInitialFunc();
    }, []);

    const loopDescription = () => {
        description.map(mp => {
            if(mp.type === 'paragraph') {
                if(mp.content) {
                    {mp.content.map(m => {
                        if(m.marks) {
                            {m.marks.map(mark => {
                                if(mark.type === 'bold') {
                                    console.log('m.text for bold: ' + m.text);
                                    bold = m.text;
                                    contentArr.push({type: 'bold', content: bold});
                                }
                                else if(mark.type === 'italic') {
                                    console.log('m.text for italics: ' + m.text);
                                    italic = m.text;
                                    contentArr.push({type: 'italic', content: italic});
                                }
                                else if(mark.type === 'strike') {
                                    console.log('m.text for strike: ' + m.text);
                                    strike = m.text;
                                    contentArr.push({type: 'strike', content: strike});
                                }
                                else if(mark.type === 'code') {
                                    console.log('m.text for code: ' + m.text);
                                    code = m.text;
                                    contentArr.push({type: 'code', content: code});
                                }
                            })}
                        }
                        else if(m.type === 'hardBreak') {
                            console.log('hardBreak bool value: ' + hardBreak);
                            hardBreak = true;
                            contentArr.push({type: 'hardBreak', content: hardBreak});
                        }
                        else {
                            console.log('m.text for paragraph: ' + paragraph);
                            paragraph = m.text;
                            contentArr.push({type: 'paragraph', content: paragraph});
                        }
                    })}
                }
            }
            else if(mp.type === 'blockquote') {
                if(mp.content) {
                    {mp.content.map(m => {
                        if(m.content) {
                            {m.content.map(c => {
                                console.log('c.text for blockquote: ' + c.text);
                                blockquote = c.text;
                                contentArr.push({type: 'blockquote', content: blockquote});
                            })}
                        }
                        else {
                            console.log('m.text for blockquote: ' + m.text);
                            blockquote = m.text;
                            contentArr.push({type: 'blockquote', content: blockquote});
                        }
                    })}
                }
            }
            else if(mp.type === 'codeBlock') {
                if(mp.content) {
                    {mp.content.map(m => {
                        if(m.content) {
                            {m.content.map(c => {
                                console.log('c.text for codeBlock: ' + c.text);
                                codeBlock = c.text;
                                contentArr.push({type: 'codeBlock', content: codeBlock});
                            })}
                        }
                        else {
                            console.log('m.text for codeBlock: ' + m.text);
                            codeBlock = m.text;
                            contentArr.push({type: 'codeBlock', content: codeBlock});
                        }
                    })}
                }
            }
            else if(mp.type === 'heading') {
                if(mp.attrs.level === 1) {
                    if(mp.content) {
                        {mp.content.map(m => {
                            console.log('m.text for h1: ' + m.text);
                            h1 = m.text;
                            contentArr.push({type: 'h1', content: h1});
                        })}
                    }
                }
                if(mp.attrs.level === 2) {
                    if(mp.content) {
                        {mp.content.map(m => {
                            console.log('m.text for h2: ' + m.text);
                            h2 = m.text;
                            contentArr.push({type: 'h2', content: h2});
                        })}
                    }
                }
                if(mp.attrs.level === 3) {
                    if(mp.content) {
                        {mp.content.map(m => {
                            console.log('m.text for h3: ' + m.text);
                            h3 = m.text;
                            contentArr.push({type: 'h3', content: h3});
                        })}
                    }
                }
                if(mp.attrs.level === 4) {
                    if(mp.content) {
                        {mp.content.map(m => {
                            console.log('m.text for h4: ' + m.text);
                            h4 = m.text;
                            contentArr.push({type: 'h4', content: h4});
                        })}
                    }
                }
                if(mp.attrs.level === 5) {
                    if(mp.content) {
                        {mp.content.map(m => {
                            console.log('m.text for h5: ' + m.text);
                            h5 = m.text;
                            contentArr.push({type: 'h5', content: h5});
                        })}
                    }
                }
                if(mp.attrs.level === 6) {
                    if(mp.content) {
                        {mp.content.map(m => {
                            console.log('m.text for h6: ' + m.text);
                            h6 = m.text;
                            contentArr.push({type: 'h6', content: h6});
                        })}
                    }
                }
            }
            else if(mp.type === 'bulletList') {
                if(mp.content) {
                    {mp.content.map(m => {
                        if(m.content) {
                            {m.content.map(c => {
                                if(c.content) {
                                    {c.content.map(t => {
                                        console.log('t.text for bulletList: ' + t.text);
                                        bulletList.push(t.text);
                                    })}
                                }
                            })}
                        }
                    })}
                    contentArr.push({type: 'bulletList', content: bulletList});
                }
            }
            else if(mp.type === 'orderedList') {
                if(mp.content) {
                    {mp.content.map(m => {
                        if(m.content) {
                            {m.content.map(c => {
                                if(c.content) {
                                    {c.content.map(t => {
                                        console.log('t.text for orderedList: ' + t.text);
                                        orderedList.push(t.text);
                                    })}
                                }
                            })}
                        }
                    })}
                    contentArr.push({type: 'orderedList', content: orderedList});
                }
            }
            // else if(mp.type === 'taskList') {
            //     if(mp.content) {
            //         {mp.content.map(m => {
            //             if(m.content) {
            //                 {m.content.map(c => {
            //                     if(c.content) {
            //                         {c.content.map(t => {
            //                             console.log('t.text for taskList: ' + t.text);
            //                             taskList.push(t.text);
            //                         })}
            //                     }
            //                 })}
            //             }
            //         })}
            //         contentArr.push({type: 'taskList', content: taskList});
            //     }
            // }
            else if(mp.type === 'horizontalRule') {
                console.log('horizontalRule bool value: ' + horizontalRule);
                horizontalRule = true;
                contentArr.push({type: 'horizontalRule', content: horizontalRule});
            }
        })
    }

    loopDescription();

    const handleUpdateFunc = async(e) => {
        e.preventDefault();
        const body = {
            title: title,
            description: description
        };
        const updateApiCall = await axios.put(
            `http://localhost:3000/notes/${id}`,
            body
        );
        const data = updateApiCall.data;
        navigate(data);
    }

    const handleGoBack = () => {
        navigate('/notes');
    }

    return (
        <div>
            <Navbar />
            <div className='p-4 flex flex-col'>
                <h3 className='text-center'>PUT /notes/:id - to update the note</h3>
                <form className='flex flex-col gap-2'>
                    <label htmlFor="title">Title:</label>
                    <input type="text" name="title" id="title" className='border pl-1 pr-1' defaultValue={title} onChange={(e) => setTitle(e.target.value)} />
                    <label htmlFor="description">Description:</label>
                    <Editor setDescription={setDescription} contentArr={contentArr} isEditMode={true} />
                    <button className='p-2 bg-black text-white rounded-lg mt-4 cursor-pointer' onClick={handleUpdateFunc}>Edit</button>
                </form>
                <button className='p-2 border rounded-lg cursor-pointer mt-2' onClick={handleGoBack}>Go Back</button>
            </div>
        </div>
    )
}