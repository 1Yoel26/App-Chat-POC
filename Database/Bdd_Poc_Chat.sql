--
-- PostgreSQL database dump
--

\restrict GqyWMTYihEtBIMEJTg8P8Na23rZYU78FZU8nRCyW0tpqGgtXwfy1UEmwK4puMKi

-- Dumped from database version 17.9
-- Dumped by pg_dump version 18.0

-- Started on 2026-12-15 19:29:50

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 218 (class 1259 OID 18902)
-- Name: chat_message; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.chat_message (
    id_message bigint NOT NULL,
    auteur character varying(20) NOT NULL,
    contenu_message text NOT NULL,
    date_envoi timestamp without time zone NOT NULL
);


ALTER TABLE public.chat_message OWNER TO postgres;

--
-- TOC entry 217 (class 1259 OID 18901)
-- Name: chat_message_id_message_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.chat_message_id_message_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.chat_message_id_message_seq OWNER TO postgres;

--
-- TOC entry 4895 (class 0 OID 0)
-- Dependencies: 217
-- Name: chat_message_id_message_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.chat_message_id_message_seq OWNED BY public.chat_message.id_message;


--
-- TOC entry 4742 (class 2604 OID 18905)
-- Name: chat_message id_message; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.chat_message ALTER COLUMN id_message SET DEFAULT nextval('public.chat_message_id_message_seq'::regclass);


--
-- TOC entry 4744 (class 2606 OID 18909)
-- Name: chat_message chat_message_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.chat_message
    ADD CONSTRAINT chat_message_pkey PRIMARY KEY (id_message);


-- Completed on 2026-12-15 19:29:51

--
-- PostgreSQL database dump complete
--

\unrestrict GqyWMTYihEtBIMEJTg8P8Na23rZYU78FZU8nRCyW0tpqGgtXwfy1UEmwK4puMKi

