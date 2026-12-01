import React, { useState, useEffect, useCallback } from "react";
import FieldsCards from "../components/FieldsCards";
import SearchBar from "../components/SearchBar";
import HashLoader from "react-spinners/HashLoader";
import Backdrop from '@mui/material/Backdrop';
import DialogBox from "../components/DialogBox";
import Grid from '@mui/material/Grid';
import Pagination from '@mui/material/Pagination';
import "./Fields.css";
import { Link } from "react-router-dom";

const Fields = () => {
    const [searchTerm, setSearchTerm] = useState("")

    const handleChange = (e) => {
        setSearchTerm(e.target.value)
        console.log(searchTerm)
    }

    const [fields, setFields] = useState()
    const [pageCount, setPageCount] = useState()
    const [page, setPage] = useState(1)
    const [isLoading, setIsLoading] = useState(false)
    const [isErrorBoxOpen, SetErroxBoxOpen] = useState(false)
    const [fieldsError, setFieldsError] = useState("")
    const closeErrorDialog = () => {
        SetErroxBoxOpen(false)
    };

    const handlePaginationChange = (event, value) => {
        setPage(value)
        console.log(page)
    };


    const findFields = useCallback(async() => {
        try {
            setIsLoading(true)
            let response = await fetch(`http://localhost:8080/api/soccer/fields?page=${page}`, {
                method: "GET",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                }
            })
            const responseData = await response.json()
            if (response.ok) {
                setFields(responseData.fields)
                const totalPage = Math.round(responseData.pageTotal)
                setPageCount(totalPage)
                setIsLoading(false)
            } else {
                throw new Error(responseData.message)
            }
        }
        catch (error) {
            console.log(error.message)
            SetErroxBoxOpen(true)
            setFieldsError(error.message)
            setIsLoading(false)
        }
    }, [page]);
    
    useEffect(() => {
        findFields();
    }, [page, findFields]);

    return (
        <>
            <DialogBox
                open={isErrorBoxOpen}
                onClick={closeErrorDialog}
                header={"Something went wrong!"}
                content={fieldsError}
                buttonTitle1={"Close"} />
            {isLoading &&
                <Backdrop open={isLoading}>
                    <div className="sweet-loading">
                        <HashLoader
                            color="#36d7b7"
                            loading={isLoading}
                            speedMultiplier="1.5"
                        />
                    </div>
                </Backdrop>
            }
            <div className="salutation">
                <h1>Find Your Field. Schedule Your Game. Get Playing.</h1>
            </div>
            {/* <div className="fields_header_container">
                <div className="fields_display">
                    <h2>Fields</h2>
                </div>
                <div className="search_bar">
                    <SearchBar onChange={handleChange} value={searchTerm} />
                </div>
            </div> */}
            {/* {!isLoading && */}
            <div className="fields_cards_container">
                <Grid container padding={2} rowGap={2}>
                    {fields?.map(field => {
                        return (
                            <Grid spacing={2} item xs={12} sm={6} md={4} lg={3}>
                            <Link className="field_link" to={`/fields/${field._id}`}>
                                <FieldsCards
                                    key={field._id}
                                    id={field._id}
                                    name={field.name}
                                    city={field.city}
                                    state={field.state}
                                    zip={field.zip}
                                />
                            </Link>
                            </Grid>
                        )
                    })}
                </Grid>
                <div className="pagination">
                    <Pagination page={page} count={pageCount} onChange={handlePaginationChange} className="pagination_nav" />
                </div>
            </div>
            {/* } */}
        </>
    )
};
export default Fields