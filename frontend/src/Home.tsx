import { ApolloCache, DefaultContext, LazyQueryExecFunction, MutationFunctionOptions, OperationVariables, gql, useLazyQuery, useMutation } from "@apollo/client";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { useEffect, useRef, useState } from "react";
import { number, object, string } from "yup";
import { myPop, reverse, sleep } from "./utils/utils";
import { parse, stringify } from "flatted";
import { Formik } from "formik";
import "./styles.css";
import tigerSrc from "./images/Tiger.png";
import trophySrc from "./images/Trophy.png";
import Nodo from "./models/Nodo";
import mySwitch from "./utils/MySwitch";
import Matriz from "./models/Matriz";

interface GenerarLaberintoFormProps {
    generarLaberinto: LazyQueryExecFunction<any, OperationVariables>;
    generarButtonDisabled: boolean;
}

function GenerarLaberintoForm({ generarLaberinto, generarButtonDisabled }: GenerarLaberintoFormProps) {
    return (
        <Card>
            <Card.Header><b>Para generar laberintos</b></Card.Header>
            <Card.Body>
                <Formik
                    initialValues={{
                        dimension: 0
                    }}
                    validationSchema={object({
                        dimension: number().required("Este campo es obligatorio").min(2).max(40)
                    })}
                    onSubmit={(values, actions) => {
                        generarLaberinto({ variables: { input: values.dimension } });
                        actions.setSubmitting(false);
                    }}>
                    {formik => (
                        <Form onSubmit={formik.handleSubmit}>
                            <Form.Group as={Row} className="mb-3" controlId="Dimension">
                                <Form.Label column sm={2}>Dimension</Form.Label>
                                <Col sm={10}>
                                    <Form.Control type="number" min={2} max={40} {...formik.getFieldProps("dimension")} placeholder="2 - 40" />
                                </Col>
                            </Form.Group>
                            <Form.Group as={Row} className="mb-3">
                                <Col sm={{ span: 10, offset: 2 }}>
                                    <Button type="submit" variant="warning" disabled={generarButtonDisabled}>Generar laberinto</Button>
                                </Col>
                            </Form.Group>
                        </Form>
                    )}
                </Formik>
            </Card.Body>
        </Card>
    );
}

interface PersistenciaFormProps {
    matriz: Matriz | null;
    cargarLaberinto: LazyQueryExecFunction<any, OperationVariables>;
    guardarLaberinto: (options?: MutationFunctionOptions<any, OperationVariables, DefaultContext, ApolloCache<any>> | undefined) => Promise<any>;
    guardarButtonDisabled: boolean;
    cargarButtonDisabled: boolean;
}

function PersistenciaForm({ matriz, cargarLaberinto, guardarLaberinto, guardarButtonDisabled, cargarButtonDisabled }: PersistenciaFormProps) {
    const [action, setAction] = useState("");

    return (
        <Card>
            <Card.Header><b>Persistencia</b></Card.Header>
            <Card.Body>
                <Formik
                    initialValues={{
                        nombre: ""
                    }}
                    validationSchema={object({
                        nombre: string().required("Este campo es obligatorio")
                    })}
                    onSubmit={(values, actions) => {
                        switch (action) {
                            case "save":
                                guardarLaberinto({
                                    variables: {
                                        input: {
                                            _id: values.nombre,
                                            maze: stringify(matriz)
                                        }
                                    }
                                });
                                break;

                            case "load":
                                cargarLaberinto({ variables: { input: values.nombre } });
                                break;

                            default:
                                break;
                        }
                        actions.setSubmitting(false);
                        setAction("");
                    }}>
                    {formik => (
                        <Form onSubmit={formik.handleSubmit}>
                            <Form.Group as={Row} className="mb-3" controlId="name">
                                <Form.Label column sm={2}>Nombre de la Partida:</Form.Label>
                                <Col sm={10}>
                                    <Form.Control type="text" placeholder="Nombre de partida" {...formik.getFieldProps("nombre")} />
                                </Col>
                            </Form.Group>
                            <Form.Group as={Row} className="mb-3">
                                <Col sm={{ span: 10, offset: 2 }}>
                                    <Button type="submit" variant="warning" className="mx-2" onClick={() => setAction("save")} disabled={guardarButtonDisabled}>Guardar partida!</Button>
                                    <Button type="submit" variant="warning" onClick={() => setAction("load")} disabled={cargarButtonDisabled}>Cargar partida!</Button>
                                </Col>
                            </Form.Group>
                        </Form>
                    )}
                </Formik>
            </Card.Body>
        </Card>
    );
}

interface UtilitiesFormValues {
    velocidad: number;
}

interface UtilitiesFormProps {
    solucionarLaberinto: (values: UtilitiesFormValues, canvas: HTMLCanvasElement, tamanoCelda: number) => void;
    descargarLaberinto: () => void;
    canvas: HTMLCanvasElement;
    tamanoCelda: number;
    solucionarButtonDisabled: boolean;
    descargarButtonDisabled: boolean;
    velocidadFieldDisabled: boolean;
}

function UtilitiesForm({ solucionarLaberinto, descargarLaberinto, canvas, tamanoCelda, solucionarButtonDisabled, descargarButtonDisabled, velocidadFieldDisabled }: UtilitiesFormProps) {
    return (
        <Formik
            initialValues={{
                velocidad: 0
            }} validationSchema={object({
                velocidad: number().required("Este campo es obligatorio").min(1).max(1000)
            })} onSubmit={(values, actions) => {
                solucionarLaberinto(values, canvas, tamanoCelda);
                actions.setSubmitting(false);
            }}>
            {
                formik => (
                    <Form onSubmit={formik.handleSubmit}>
                        <Form.Group className="mb-3 d-flex align-items-center" controlId="speed">
                            <Form.Label className="me-3">Velocidad (ms): </Form.Label>
                            <Form.Control type="number" size="sm" placeholder="0 - 1000" min={1} max={1000} {...formik.getFieldProps("velocidad")} className="me-3" disabled={velocidadFieldDisabled} />
                            <Button variant="success" type="submit" className="me-3" disabled={solucionarButtonDisabled}>Resolver Laberinto</Button>
                            <Button variant="warning" className="me-3" onClick={() => descargarLaberinto()} disabled={descargarButtonDisabled}>Guardar Imagen</Button>
                        </Form.Group>
                    </Form>
                )
            }
        </Formik>
    );
}

function Home() {
    const winnerRef = useRef<boolean | null>(null);
    const [matriz, setMatriz] = useState<Matriz | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const [generarButtonDisabled, setGenerarButtonDisabled] = useState(false);
    const [guardarButtonDisabled, setGuardarButtonDisabled] = useState(true);
    const [cargarButtonDisabled, setCargarButtonDisabled] = useState(false);
    const [solucionarButtonDisabled, setSolucionarButtonDisabled] = useState(true);
    const [descargarButtonDisabled, setDescargarButtonDisabled] = useState(true);
    const [velocidadFieldDisabled, setVelocidadFieldDisabled] = useState(true);

    const [generarLaberinto] = useLazyQuery(gql`query GenerateMaze($input: Int!) { generateMaze(dim: $input) }`, {
        fetchPolicy: "no-cache", //Importante, Apollo Client usa datos cacheados, si no se usa esto, se genera el mismo laberinto para la misma dimensión
        onCompleted: data => {
            if (data && data.generateMaze) {
                setMatriz(JsonToMaze(data.generateMaze));
                winnerRef.current = false;
                activateButtons(false);
            }
        },
        onError: error => console.error(error.message)
    });

    const [cargarLaberinto] = useLazyQuery(gql`query Maze($input: String!) { maze(_id: $input) { _id maze } }`, {
        onCompleted: data => {
            if (data && data.maze.maze) {
                setMatriz(JsonToMaze(data.maze.maze));
                winnerRef.current = false;
                activateButtons(false);
            }
        },
        onError: error => console.error(error.message)
    });

    const [guardarLaberinto] = useMutation(gql`mutation SaveMaze($input: SavedGameInput!) { saveMaze(input: $input) { _id maze } }`);

    function activateButtons(solucion: boolean) {
        setGenerarButtonDisabled(false);
        setGuardarButtonDisabled(false);
        setCargarButtonDisabled(false);
        setVelocidadFieldDisabled(solucion);
        setDescargarButtonDisabled(false);
        setSolucionarButtonDisabled(solucion);
    }

    function deactivateButtons() {
        setGenerarButtonDisabled(true);
        setGuardarButtonDisabled(true);
        setCargarButtonDisabled(true);
        setSolucionarButtonDisabled(true);
        setDescargarButtonDisabled(true);
    }

    function JsonToMaze(code: string) {
        function reconstructNodo(obj: any, reconstructedNodesMap: Map<any, Nodo>): Nodo {
            // Proceed with reconstruction only if the object hasn't been reconstructed before, to avoid circular references
            if (!reconstructedNodesMap.has(obj)) {
                // Create a new Nodo instance
                const nodo = new Nodo(obj.tamanyo, obj.ejeX, obj.ejeY);
                reconstructedNodesMap.set(obj, nodo); // Add the object to the reconstructedNodesMap

                // Set properties of the new Nodo instance
                nodo.visitado = (reconstructedNodesMap.size - 1 === 0) ? true : obj.visitado; //Sets the first node as visitado
                nodo.nodoFinal = obj.nodoFinal;
                nodo.conexiones = obj.conexiones;

                // Recursively reconstruct the nested objects
                nodo.norte = obj.norte ? reconstructNodo(obj.norte, reconstructedNodesMap) : undefined;
                nodo.este = obj.este ? reconstructNodo(obj.este, reconstructedNodesMap) : undefined;
                nodo.sur = obj.sur ? reconstructNodo(obj.sur, reconstructedNodesMap) : undefined;
                nodo.oeste = obj.oeste ? reconstructNodo(obj.oeste, reconstructedNodesMap) : undefined;

                // Reattach the switchN method
                nodo.switchN = new mySwitch([
                    null,
                    () => nodo.norte,
                    () => nodo.este,
                    () => nodo.sur,
                    () => nodo.oeste
                ]);

                return nodo;
            }
            return reconstructedNodesMap.get(obj)!;
        }

        let fromJSON = parse(code);
        return new Matriz(fromJSON.dimension, reconstructNodo(fromJSON.control, new Map<any, Nodo>()), fromJSON.solucion);
    }

    function autoMovement(canvas: HTMLCanvasElement, velocidad: number, tamanoCelda: number, next: Nodo, solution: Node[]) {
        let nS = myPop(solution);
        mark(canvas, matriz?.control?.ejeX!, matriz?.control?.ejeY!, next.ejeX, next.ejeY, matriz?.control?.tamanyo!, "grey", tamanoCelda);
        if (matriz?.control)
            matriz.control = next;
        if (next.nodoFinal) {
            winnerRef.current = true;
            activateButtons(true);
        }
        else
            sleep(velocidad).then(() => autoMovement(canvas, velocidad, tamanoCelda, next.go(nS[1]), nS[0]));
    }

    function solucionarLaberinto(values: UtilitiesFormValues, canvas: HTMLCanvasElement, tamanoCelda: number) {
        function correctSpeed() {
            if (matriz && matriz.solucion) {
                deactivateButtons();
                let solucion = reverse(matriz.solucion);
                let newSolution = myPop(solucion);
                winnerRef.current = true;
                sleep(values.velocidad).then(() => {
                    if (matriz.control)
                        autoMovement(canvas, values.velocidad, tamanoCelda, matriz.control.go(newSolution[1]), newSolution[0])
                });
            }
        }
        if (!(isNaN(values.velocidad) || values.velocidad < 0 || values.velocidad > 1000) && !winnerRef.current)
            correctSpeed();
    }

    function descargarLaberinto() {
        const canvas = canvasRef.current;
        const link = document.createElement("a");
        link.download = "laberinto.png";
        if (canvas)
            link.href = canvas.toDataURL();
        link.click();
    }

    function drawNode(canvas: HTMLCanvasElement, node: Nodo, tamanoCelda: number) {
        let ctx = canvas.getContext("2d");
        if (ctx) {
            let X = node.ejeX, Y = node.ejeY, T = node.tamanyo;
            let drawLine = (x1: number, y1: number, x2: number, y2: number) => {
                if (ctx) {
                    ctx.moveTo(x1, y1);
                    ctx.lineTo(x2, y2);
                }
            }
            let drawSwitch = new mySwitch([
                null,
                () => {
                    drawLine(X, Y, X + T, Y);
                },
                () => {
                    drawLine(X + T, Y, X + T, Y + T);
                },
                () => {
                    drawLine(X, Y + T, X + T, Y + T);
                },
                () => {
                    drawLine(X, Y, X, Y + T);
                }
            ]);
            ctx.beginPath();
            ctx.lineWidth = 1;
            ctx.strokeStyle = "red";
            ctx.rect(X, Y, T, T);
            ctx.fillStyle = "yellow";
            ctx.fill();
            ctx.stroke();
            node.conexiones.forEach(e => {
                if (ctx) {
                    ctx.beginPath();
                    drawSwitch.getFunction(e)!();
                    ctx.lineWidth = 2;
                    ctx.strokeStyle = 'yellow';
                    ctx.stroke();
                }
            });

            const tiger = new Image();
            tiger.addEventListener("load", () => {
                if (node.visitado && ctx)
                    ctx.drawImage(tiger, X + (tamanoCelda * 0.25), Y + (tamanoCelda * 0.25), tamanoCelda - (tamanoCelda * 0.5), tamanoCelda - (tamanoCelda * 0.5));
            });
            tiger.src = tigerSrc;

            const trophy = new Image();
            trophy.addEventListener("load", () => {
                if (node.nodoFinal && ctx)
                    ctx.drawImage(trophy, X + (tamanoCelda * 0.25), Y + (tamanoCelda * 0.25), tamanoCelda - (tamanoCelda * 0.5), tamanoCelda - (tamanoCelda * 0.5));
            });
            trophy.src = trophySrc;
        }
    }

    function dibujaCelda(canvas: HTMLCanvasElement, raiz: any, node: any, i: number, j: number, n: number, tamanoCelda: number): any {
        drawNode(canvas, node, tamanoCelda);
        return (j < n) ? dibujaCelda(canvas, raiz, node.este, i, j + 1, n, tamanoCelda) : (i < n) ? dibujaCelda(canvas, raiz.sur, raiz.sur, i + 1, 1, n, tamanoCelda) : true;
    }

    function loadImage(canvas: HTMLCanvasElement, x: number, y: number, tamanoCelda: number) {
        let ctx = canvas.getContext("2d");
        if (ctx) {
            const tiger = new Image();
            tiger.addEventListener("load", () => {
                ctx?.drawImage(tiger, x + (tamanoCelda * 0.25), y + (tamanoCelda * 0.25), tamanoCelda - (tamanoCelda * 0.5), tamanoCelda - (tamanoCelda * 0.5));
            });
            tiger.src = tigerSrc;
        }
    }

    function mark(canvas: HTMLCanvasElement, x1: number, y1: number, x2: number, y2: number, tam: number, co: string, tamanoCelda: number) {
        let ctx = canvas.getContext("2d");
        if (ctx) {
            ctx.beginPath();
            ctx.rect(x1 + (tam * 0.25), y1 + (tam * 0.25), tam - (tam * 0.5), tam - (tam * 0.5));
            ctx.fillStyle = co;
            ctx.fill();
            ctx.stroke();
            loadImage(canvas, x2, y2, tamanoCelda);
        }
    }

    useEffect(() => {
        if (matriz && canvasRef.current) {
            const canvas = canvasRef.current;

            const handleMovement = (e: KeyboardEvent) => {
                let next: any = null, num: number, boton;
                let controlSwitch: mySwitch = new mySwitch([
                    () => {
                        next = matriz.control?.oeste;
                        num = 4;
                    },
                    () => {
                        next = matriz.control?.norte;
                        num = 1;
                    },
                    () => {
                        next = matriz.control?.este;
                        num = 2;
                    },
                    () => {
                        next = matriz.control?.sur;
                        num = 3;
                    }
                ]);

                function canMove() {
                    if (matriz) {
                        let check = matriz.control?.conexiones.some(e => {
                            return (e === num) ?
                                (mark(canvas, matriz.control?.ejeX!, matriz.control?.ejeY!, next.ejeX, next.ejeY, matriz.control?.tamanyo!, "white", matriz.control?.tamanyo!), true) :
                                false;
                        });
                        if (check)
                            if (next.nodoFinal) {
                                winnerRef.current = true;
                                activateButtons(true);
                            }
                            else {
                                if (matriz.control) {
                                    matriz.control.visitado = false;
                                    next.visitado = true;
                                    matriz.control = next;
                                }
                            }
                        else {
                            console.log("Wall");
                            //vista.fail.play(); //Sonido
                        }
                    }
                }
                boton = (e.keyCode) - 37;
                if (0 <= boton && boton <= 4)
                    controlSwitch.getFunction(boton)!();
                if (next && !winnerRef.current)
                    canMove();
            };

            canvas.width = 50 * matriz.dimension;
            canvas.height = 50 * matriz.dimension;

            dibujaCelda(canvas, matriz.control, matriz.control, 1, 1, matriz.dimension, 50);

            window.addEventListener("keydown", handleMovement);

            // Remove event listener when component unmounts or when a new maze is generated
            return () => {
                window.removeEventListener("keydown", handleMovement);
            };
        }
    }, [matriz]);

    useEffect(() => {
        winnerRef.current = true;
    }, []);

    return (
        <Container fluid>
            <Row>
                <Col>
                    <header className="page-header text-center">
                        <p>Instrucciones:<br />
                            1)	Para generar un laberinto y comenzar una partida desde cero: Click en <span style={{ color: "red" }}>Generar Laberinto</span><br />
                            2)	Para buscar una partida previa en el historial: <span style={{ color: "red" }}>Click en Cargar Partida</span><br />
                            3)	Si sale de la pagina o le da Click al boton <span style={{ color: "red" }}>Salvar Partida</span> se guardara su progreso.</p>
                    </header>
                </Col>
            </Row>
            <Row>
                <Col>
                    <div className="text-center">
                        <canvas ref={canvasRef} />
                    </div>
                    <hr />
                </Col>
            </Row>
            <Row className="align-items-center">
                <Col xs={6}>
                    <GenerarLaberintoForm generarLaberinto={generarLaberinto} generarButtonDisabled={generarButtonDisabled} />
                </Col>
                <Col xs={6}>
                    <PersistenciaForm matriz={matriz} cargarLaberinto={cargarLaberinto} guardarLaberinto={guardarLaberinto} guardarButtonDisabled={guardarButtonDisabled} cargarButtonDisabled={cargarButtonDisabled} />
                </Col>
            </Row>
            <Row className="justify-content-center" hidden>
                <Col>
                    <hr />
                    <Form>
                        <Form.Group as={Row} className="mb-3" controlId="isLocal">
                            <Col className="text-center d-flex align-items-center">
                                <div className="mx-auto">
                                    <Form.Check label="Local" />
                                </div>
                            </Col>
                        </Form.Group>
                    </Form>
                </Col>
            </Row>
            <Row className="justify-content-center">
                <hr />
                <Col xs={6}>
                    <UtilitiesForm
                        solucionarLaberinto={solucionarLaberinto}
                        descargarLaberinto={descargarLaberinto}
                        canvas={canvasRef.current!}
                        tamanoCelda={50}
                        solucionarButtonDisabled={solucionarButtonDisabled}
                        descargarButtonDisabled={descargarButtonDisabled}
                        velocidadFieldDisabled={velocidadFieldDisabled}
                    />
                </Col>
            </Row>
        </Container>
    );
}

export default Home;