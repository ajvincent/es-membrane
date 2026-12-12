import assert from 'node:assert/strict';
import { StructureKind, CodeBlockWriter, printStructure, Node, SyntaxKind, Structure, forEachStructureChild, Writers, ModuleResolutionKind, ScriptTarget, ModuleKind, Project } from 'ts-morph';
import MultiMixinBuilder from 'mixin-decorators';
import path from 'node:path';

var ExpressionStructureKind;
(function (ExpressionStructureKind) {
    ExpressionStructureKind[ExpressionStructureKind["UnknownString"] = 1000999999] = "UnknownString";
    ExpressionStructureKind[ExpressionStructureKind["QualifiedName"] = 1001000000] = "QualifiedName";
    ExpressionStructureKind[ExpressionStructureKind["Literal"] = 1001000001] = "Literal";
    ExpressionStructureKind[ExpressionStructureKind["Call"] = 1001000002] = "Call";
    ExpressionStructureKind[ExpressionStructureKind["Parentheses"] = 1001000003] = "Parentheses";
    ExpressionStructureKind[ExpressionStructureKind["TypeArgumented"] = 1001000004] = "TypeArgumented";
    ExpressionStructureKind[ExpressionStructureKind["Array"] = 1001000005] = "Array";
    ExpressionStructureKind[ExpressionStructureKind["Function"] = 1001000006] = "Function";
    ExpressionStructureKind[ExpressionStructureKind["Primitive"] = 1001000007] = "Primitive";
    ExpressionStructureKind[ExpressionStructureKind["Unary"] = 1001000008] = "Unary";
    ExpressionStructureKind[ExpressionStructureKind["Binary"] = 1001000009] = "Binary";
    ExpressionStructureKind[ExpressionStructureKind["Ternary"] = 1001000010] = "Ternary";
    ExpressionStructureKind[ExpressionStructureKind["Object"] = 1001000011] = "Object";
    ExpressionStructureKind[ExpressionStructureKind["Template"] = 1001000012] = "Template";
})(ExpressionStructureKind || (ExpressionStructureKind = {}));

var StatementStructureKind;
(function (StatementStructureKind) {
    StatementStructureKind[StatementStructureKind["UnknownString"] = 1002000000] = "UnknownString";
    StatementStructureKind[StatementStructureKind["Comment"] = 1002000001] = "Comment";
    StatementStructureKind[StatementStructureKind["Keyword"] = 1002000002] = "Keyword";
    StatementStructureKind[StatementStructureKind["Expression"] = 1002000003] = "Expression";
    StatementStructureKind[StatementStructureKind["Block"] = 1002000004] = "Block";
    StatementStructureKind[StatementStructureKind["If"] = 1002000005] = "If";
    StatementStructureKind[StatementStructureKind["Switch"] = 1002000006] = "Switch";
    StatementStructureKind[StatementStructureKind["Case"] = 1002000007] = "Case";
    StatementStructureKind[StatementStructureKind["While"] = 1002000008] = "While";
    StatementStructureKind[StatementStructureKind["Try"] = 1002000009] = "Try";
    StatementStructureKind[StatementStructureKind["For"] = 1002000010] = "For";
    StatementStructureKind[StatementStructureKind["ForIn"] = 1002000011] = "ForIn";
    StatementStructureKind[StatementStructureKind["ForOf"] = 1002000012] = "ForOf";
    StatementStructureKind[StatementStructureKind["Label"] = 1002000013] = "Label";
    StatementStructureKind[StatementStructureKind["ImportEquals"] = 1002000014] = "ImportEquals";
    StatementStructureKind[StatementStructureKind["Module"] = 1002000015] = "Module";
    StatementStructureKind[StatementStructureKind["With"] = 1002000016] = "With";
    StatementStructureKind[StatementStructureKind["NotEmitted"] = 1002000017] = "NotEmitted";
    StatementStructureKind[StatementStructureKind["Labeled"] = 1002000018] = "Labeled";
    /** @deprecated */
    StatementStructureKind[StatementStructureKind["UnknownWriter"] = 1002000019] = "UnknownWriter";
})(StatementStructureKind || (StatementStructureKind = {}));

var TypeStructureKind;
(function (TypeStructureKind) {
    TypeStructureKind[TypeStructureKind["Literal"] = 1000000000] = "Literal";
    TypeStructureKind[TypeStructureKind["String"] = 1000000001] = "String";
    TypeStructureKind[TypeStructureKind["Number"] = 1000000002] = "Number";
    TypeStructureKind[TypeStructureKind["Writer"] = 1000000003] = "Writer";
    TypeStructureKind[TypeStructureKind["QualifiedName"] = 1000000004] = "QualifiedName";
    TypeStructureKind[TypeStructureKind["Parentheses"] = 1000000005] = "Parentheses";
    TypeStructureKind[TypeStructureKind["PrefixOperators"] = 1000000006] = "PrefixOperators";
    TypeStructureKind[TypeStructureKind["Infer"] = 1000000007] = "Infer";
    TypeStructureKind[TypeStructureKind["Union"] = 1000000008] = "Union";
    TypeStructureKind[TypeStructureKind["Intersection"] = 1000000009] = "Intersection";
    TypeStructureKind[TypeStructureKind["Tuple"] = 1000000010] = "Tuple";
    TypeStructureKind[TypeStructureKind["Array"] = 1000000011] = "Array";
    TypeStructureKind[TypeStructureKind["Conditional"] = 1000000012] = "Conditional";
    TypeStructureKind[TypeStructureKind["IndexedAccess"] = 1000000013] = "IndexedAccess";
    TypeStructureKind[TypeStructureKind["Mapped"] = 1000000014] = "Mapped";
    TypeStructureKind[TypeStructureKind["TypeArgumented"] = 1000000015] = "TypeArgumented";
    TypeStructureKind[TypeStructureKind["Function"] = 1000000016] = "Function";
    TypeStructureKind[TypeStructureKind["Parameter"] = 1000000017] = "Parameter";
    TypeStructureKind[TypeStructureKind["TemplateLiteral"] = 1000000018] = "TemplateLiteral";
    TypeStructureKind[TypeStructureKind["MemberedObject"] = 1000000019] = "MemberedObject";
    TypeStructureKind[TypeStructureKind["Import"] = 1000000020] = "Import";
    TypeStructureKind[TypeStructureKind["TypePredicate"] = 1000000021] = "TypePredicate";
    TypeStructureKind[TypeStructureKind["NamedTupleMember"] = 1000000022] = "NamedTupleMember";
    TypeStructureKind[TypeStructureKind["Optional"] = 1000000023] = "Optional";
})(TypeStructureKind || (TypeStructureKind = {}));

/** @internal */
class StructureClassesMapClass extends Map {
    clone(structure) {
        return this.get(structure.kind).clone(structure);
    }
    #cloneWithKind(kind, structure) {
        return this.get(kind).clone(structure);
    }
    cloneArray(structures) {
        return structures.map((structure) => {
            if (typeof structure === "string" || typeof structure === "function")
                return structure;
            return this.clone(structure);
        });
    }
    cloneArrayWithKind(kind, structures) {
        return structures.map((structure) => {
            if (typeof structure === "string" || typeof structure === "function")
                return structure;
            return this.get(kind).clone(structure);
        });
    }
    cloneRequiredAndOptionalArray(sources, requiredSourceKind, optionalSourceKind) {
        const sourceArray = this.forceArray(sources);
        return sourceArray.map((sourceValue) => this.#cloneRequiredOrOptionalStructure(sourceValue, requiredSourceKind, optionalSourceKind));
    }
    #cloneRequiredOrOptionalStructure(sourceValue, requiredSourceKind, optionalSourceKind) {
        if (sourceValue.kind === requiredSourceKind) {
            return this.#cloneWithKind(requiredSourceKind, sourceValue);
        }
        return this.#cloneWithKind(optionalSourceKind, sourceValue);
    }
    forceArray(sources) {
        if (Array.isArray(sources)) {
            return sources;
        }
        return [sources];
    }
}
const StructureClassesMap = new StructureClassesMapClass();

function isClassMemberStructure(structure) {
    switch (structure.kind) {
        case StructureKind.ClassStaticBlock:
        case StructureKind.Constructor:
        case StructureKind.GetAccessor:
        case StructureKind.Method:
        case StructureKind.Property:
        case StructureKind.SetAccessor:
            return true;
    }
    return false;
}
function isJsxStructure(structure) {
    switch (structure.kind) {
        case StructureKind.JsxAttribute:
        case StructureKind.JsxElement:
        case StructureKind.JsxSelfClosingElement:
        case StructureKind.JsxSpreadAttribute:
            return true;
    }
    return false;
}
function isObjectLiteralExpressionPropertyStructure(structure) {
    switch (structure.kind) {
        case StructureKind.GetAccessor:
        case StructureKind.Method:
        case StructureKind.PropertyAssignment:
        case StructureKind.SetAccessor:
        case StructureKind.ShorthandPropertyAssignment:
        case StructureKind.SpreadAssignment:
            return true;
    }
    return false;
}
function isTSMorphStatementedStructure(structure) {
    switch (structure.kind) {
        case StructureKind.ClassStaticBlock:
        case StructureKind.Constructor:
        case StructureKind.Function:
        case StructureKind.GetAccessor:
        case StructureKind.Method:
        case StructureKind.Module:
        case StructureKind.SetAccessor:
        case StructureKind.SourceFile:
            return true;
    }
    return false;
}
function isTSMorphStatementStructure(structure) {
    switch (structure.kind) {
        case StructureKind.Class:
        case StructureKind.Enum:
        case StructureKind.ExportAssignment:
        case StructureKind.ExportDeclaration:
        case StructureKind.Function:
        case StructureKind.ImportDeclaration:
        case StructureKind.Interface:
        case StructureKind.Module:
        case StructureKind.TypeAlias:
        case StructureKind.VariableStatement:
            return true;
    }
    return false;
}
function isTypeElementMemberStructure(structure) {
    switch (structure.kind) {
        case StructureKind.CallSignature:
        case StructureKind.ConstructSignature:
        case StructureKind.IndexSignature:
        case StructureKind.MethodSignature:
        case StructureKind.PropertySignature:
            return true;
    }
    return false;
}

function isStatementedStructure(structure) {
    if (isTSMorphStatementedStructure(structure))
        return true;
    switch (structure.kind) {
        case StatementStructureKind.Block:
            return true;
    }
    return false;
}

class StatementStructureClassesMapClass extends Map {
    clone(structure) {
        switch (structure.kind) {
            case StructureKind.Class:
            case StructureKind.Enum:
            case StructureKind.ExportAssignment:
            case StructureKind.ExportDeclaration:
            case StructureKind.Function:
            case StructureKind.ImportDeclaration:
            case StructureKind.Interface:
            case StructureKind.Module:
            case StructureKind.TypeAlias:
            case StructureKind.VariableStatement:
                return StructureClassesMap.clone(structure);
        }
        return this.get(structure.kind).clone(structure);
    }
    cloneArray(structures) {
        return structures.map((structure) => this.clone(structure));
    }
}
const StatementStructureClassesMap = new StatementStructureClassesMapClass();

const COPY_FIELDS = Symbol("copy fields");
const REPLACE_WRITER_WITH_STRING = Symbol("replaceWriterWithString");
const STRUCTURE_CHILDREN = Symbol("otherwise unreachable structure and type-structure children");
const WRITE_BETWEEN_TRIVIA = Symbol("write contents between trivia");
const WRITE_STATEMENTS_SEQUENCE = Symbol("write statements sequence");

const WRITER_FUNCTION_KEY = Symbol("writerFunction");
const DEREGISTER_WRITER = Symbol("deregister writerFunction");
class WriterStructuresBase {
    static #writerToStructureMap = new WeakMap();
    static getWriterStructureForCallback(writer) {
        return WriterStructuresBase.#writerToStructureMap.get(writer);
    }
    writerFunction = (writer) => {
        this[WRITER_FUNCTION_KEY](writer);
    };
    constructor() {
        WriterStructuresBase.#writerToStructureMap.set(this.writerFunction, this);
    }
    /**
     * Write a start token, invoke a block, and write the end token, in that order.
     * @param writer - the code block writer.
     * @param startToken - the start token.
     * @param endToken - the end token.
     * @param newLine - true if we should call `.newLine()` after the start and before the end.
     * @param indent - true if we should indent the block statements.
     * @param block - the callback to execute for the block statements.
     *
     * @see {@link https://github.com/dsherret/code-block-writer/issues/44}
     */
    static pairedWrite(writer, startToken, endToken, newLine, indent, block) {
        writer.write(startToken);
        if (newLine)
            writer.newLine();
        if (indent)
            writer.indent(block);
        else
            block();
        if (newLine)
            writer.newLine();
        writer.write(endToken);
    }
    static [REPLACE_WRITER_WITH_STRING](value) {
        if (typeof value === "function") {
            const writer = new CodeBlockWriter();
            value(writer);
            return writer.toString();
        }
        return value;
    }
    /** @internal */
    [DEREGISTER_WRITER]() {
        WriterStructuresBase.#writerToStructureMap.delete(this.writerFunction);
    }
}

const BUILD_ARRAY_WRAPPER = Symbol("build new array");
const GET_OUTER_TYPE = Symbol("get outer type");
const CONVERT_OUTER_TO_INNER = Symbol("convert outer type to inner type");

/**
 * This is a minimalist ProxyHandler for methods of Array.prototype.
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy#handler_functions}
 *
 * @internal
 */
class ArrayPrototypeProxyHandler {
    static #shadowToMethodName = new WeakMap();
    static #proxyToArrayImpl = new WeakMap();
    /** The prototype to use for shadow targets. */
    static proto = [];
    static {
        const handler = new ArrayPrototypeProxyHandler();
        for (const key of Reflect.ownKeys(Array.prototype)) {
            if (key === "length")
                continue;
            const shadow = function () {
                // do nothing
            };
            const proxy = new Proxy(shadow, handler);
            const desc = {
                configurable: false,
                enumerable: true,
                writable: false,
                value: proxy,
            };
            Reflect.defineProperty(this.proto, key, desc);
            this.#shadowToMethodName.set(shadow, key);
        }
        // length get/set support
        {
            const shadowGetter = function () {
                // do nothing
            };
            const proxyGetter = new Proxy(shadowGetter, handler);
            this.#shadowToMethodName.set(shadowGetter, "getLength");
            const shadowSetter = function () {
                // do nothing
            };
            const proxySetter = new Proxy(shadowSetter, handler);
            this.#shadowToMethodName.set(shadowSetter, "setLength");
            const desc = {
                configurable: false,
                enumerable: false,
                get: proxyGetter,
                set: proxySetter,
            };
            Reflect.defineProperty(this.proto, "length", desc);
        }
    }
    /**
     * Tie a proxy to its shadow array implementation.
     * @param proxyThis The proxy.
     * @param arrayImpl The shadow array.
     *
     * @internal
     */
    static assignProxyToArrayImpl(proxyThis, arrayImpl) {
        this.#proxyToArrayImpl.set(proxyThis, arrayImpl);
    }
    constructor() {
        // do nothing
    }
    // ProxyHandler
    apply(shadowTarget, thisArg, // a proxy
    argArray) {
        const methodName = ArrayPrototypeProxyHandler.#shadowToMethodName.get(shadowTarget);
        const arrayImpl = ArrayPrototypeProxyHandler.#proxyToArrayImpl.get(thisArg);
        // @ts-expect-error methodName is not a number, damn it
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call
        return arrayImpl[methodName](...argArray);
    }
}

/**
 * Utility to get a range of indexes for a given length.
 *
 * @internal
 */
function indexRange(length) {
    const indexes = [];
    for (let i = 0; i < length; i++) {
        indexes.push(i);
    }
    return indexes;
}

/**
 * A proxy handler for array.length, array[index].  The array prototype will be `ArrayPrototypeProxyHandler.proto`.
 * @internal
 */
class ArrayElementsProxyHandler {
    static #getIndex(p) {
        if (typeof p === "string") {
            const np = parseFloat(p);
            if (np % 1 === 0 && np >= 0) {
                return np;
            }
        }
    }
    #shadowToArrayImplMap = new WeakMap();
    /**
     * Tie a shadow array to the array implementation.
     * @param shadowTarget
     * @param arrayImpl
     *
     * @internal
     */
    assignShadowToArrayImpl(shadowTarget, arrayImpl) {
        this.#shadowToArrayImplMap.set(shadowTarget, arrayImpl);
    }
    // ProxyHandler
    defineProperty(shadowTarget, property, attributes) {
        const arrayImpl = this.#shadowToArrayImplMap.get(shadowTarget);
        if (property === "length") {
            arrayImpl.setLength((attributes.get === undefined
                ? attributes.value
                : attributes.get()));
            return true;
        }
        const index = ArrayElementsProxyHandler.#getIndex(property);
        if (typeof index === "number") {
            arrayImpl.replaceAt(index, (attributes.get === undefined
                ? attributes.value
                : attributes.get()));
            return true;
        }
        return false;
    }
    // ProxyHandler
    deleteProperty(shadowTarget, p) {
        return false;
    }
    // ProxyHandler
    getOwnPropertyDescriptor(shadowTarget, p) {
        const arrayImpl = this.#shadowToArrayImplMap.get(shadowTarget);
        if (p === "length") {
            const value = arrayImpl.getLength();
            return { value, writable: true, enumerable: false, configurable: false };
        }
        const np = ArrayElementsProxyHandler.#getIndex(p);
        if (typeof np === "number" && np < arrayImpl.getLength()) {
            const value = arrayImpl.at(np);
            return { value, writable: true, enumerable: true, configurable: true };
        }
        return Reflect.getOwnPropertyDescriptor(shadowTarget, p);
    }
    // ProxyHandler
    get(shadowTarget, p, receiver) {
        const arrayImpl = this.#shadowToArrayImplMap.get(shadowTarget);
        if (p === "length") {
            const value = arrayImpl.getLength();
            /* arrayImpl should've updated shadowTarget.length
            shadowTarget.length = value;
            */
            return value;
        }
        const np = ArrayElementsProxyHandler.#getIndex(p);
        if (typeof np === "number" && np < arrayImpl.getLength()) {
            const value = arrayImpl.at(np);
            /* arrayImpl should've updated shadowTarget[np]
            shadowTarget[np] = value;
            */
            return value;
        }
        return Reflect.get(shadowTarget, p, receiver);
    }
    // ProxyHandler
    has(shadowTarget, p) {
        if (p === "length")
            return true;
        const arrayImpl = this.#shadowToArrayImplMap.get(shadowTarget);
        const np = ArrayElementsProxyHandler.#getIndex(p);
        if (typeof np === "number" && np < arrayImpl.getLength())
            return true;
        return Reflect.has(shadowTarget, p);
    }
    // ProxyHandler
    ownKeys(shadowTarget) {
        const arrayImpl = this.#shadowToArrayImplMap.get(shadowTarget);
        const keys = indexRange(arrayImpl.getLength()).map(String);
        keys.push("length");
        // only length is not configurable, and the array is extensible
        // so we don't need to update the shadow target specifically
        // if someone makes innerElements non-extensible, this will cause problems
        return keys;
    }
    // ProxyHandler
    preventExtensions(shadowTarget) {
        return false;
    }
    // ProxyHandler
    set(shadowTarget, p, newValue, receiver) {
        const arrayImpl = this.#shadowToArrayImplMap.get(shadowTarget);
        if (p === "length") {
            arrayImpl.setLength(newValue);
            return true;
        }
        const np = ArrayElementsProxyHandler.#getIndex(p);
        if (typeof np === "number") {
            arrayImpl.replaceAt(np, newValue);
            return true;
        }
        return false;
    }
    // ProxyHandler
    setPrototypeOf(shadowTarget, v) {
        return false;
    }
}

/**
 * This is a helper for implementing methods of an array, so the proxy can report the correct results.
 *
 * Subclass methods you must implement:
 *
 * - static createProxy (returns new ShadowArrayImpl(innerElements).proxy)
 * - [BUILD_ARRAY_WRAPPER]
 * - [CONVERT_OUTER_TO_INNER]
 *
 * Your constructor should be protected, not public.
 */
class ShadowArrayImpl {
    static #arrayElementsHandler = new ArrayElementsProxyHandler();
    /**
     * @param innerElements {InnerTypeElement<OuterType>[]} the elements implementing the native type
     *
     * @returns {OuterType[]} the proxy defining the wrapped type array.
     *
     * @remarks `return new ShadowArrayImplSubclass(innerElements).proxy;`
     */
    static createProxy(innerElements) {
        throw new Error("override this method");
    }
    /** Our proxy to implement the array. */
    proxy;
    /** The _actual_ values we're reflecting.  This is a live pointer to the array, not a slice. */
    #innerElements;
    /** Convenience function to avoid binding over and over again. */
    #convertOuterTypeToInner = (outerType) => this[CONVERT_OUTER_TO_INNER](outerType);
    /** The shadow target. */
    #shadow;
    constructor(innerElements) {
        /* You should have come here via ShadowArrayImpl::createProxy, which you should have overridden. */
        this.#innerElements = innerElements;
        this.#shadow = []; // necessary for Array.isArray()
        Reflect.defineProperty(this.#shadow, "length", {
            configurable: false,
            enumerable: false,
        });
        Reflect.setPrototypeOf(this.#shadow, ArrayPrototypeProxyHandler.proto);
        this.proxy = new Proxy(this.#shadow, ShadowArrayImpl.#arrayElementsHandler);
        ShadowArrayImpl.#arrayElementsHandler.assignShadowToArrayImpl(this.#shadow, this);
        ArrayPrototypeProxyHandler.assignProxyToArrayImpl(this.proxy, this);
    }
    /** proxy access to get length() */
    getLength() {
        // proxy invariant technically only applies for NWNC descriptors, but in our implementation we're not likely to care
        return this.#innerElements.length;
    }
    /** proxy access to set length() */
    setLength(newLength) {
        this.#innerElements.length = newLength;
    }
    /** proxy prototype helper to set [index] */
    replaceAt(index, value) {
        this.#innerElements[index] = this.#convertOuterTypeToInner(value);
    }
    // OuterType[]
    at(index) {
        const innerElement = this.#innerElements.at(index);
        // proxy invariant technically only applies for NWNC descriptors, but in our implementation we're not likely to care
        return innerElement?.[GET_OUTER_TYPE]();
    }
    // OuterType[]
    *[Symbol.iterator]() {
        for (const innerValue of this.#innerElements)
            yield innerValue[GET_OUTER_TYPE]();
    }
    // OuterType[]
    get [Symbol.unscopables]() {
        throw new Error("not yet implemented");
    }
    // OuterType[]
    pop() {
        return this.#innerElements.pop()?.[GET_OUTER_TYPE]();
    }
    // OuterType[]
    push(...outerItems) {
        const innerItems = outerItems.map(this.#convertOuterTypeToInner);
        return this.#innerElements.push(...innerItems);
    }
    // OuterType[]
    concat(...items) {
        const newOuterItems = items.flatMap((item) => item.slice());
        return this[BUILD_ARRAY_WRAPPER](...this.#innerElements, ...newOuterItems.map(this.#convertOuterTypeToInner));
    }
    // OuterType[]
    join(separator) {
        return this.#innerElements
            .map((element) => element[GET_OUTER_TYPE]())
            .join(separator);
    }
    // OuterType[]
    reverse() {
        this.#innerElements.reverse();
        return this.proxy;
    }
    // OuterType[]
    shift() {
        return this.#innerElements.shift()?.[GET_OUTER_TYPE]();
    }
    // OuterType[]
    slice(start, end) {
        return this[BUILD_ARRAY_WRAPPER](...this.#innerElements.slice(start, end));
    }
    // OuterType[]
    sort(compareFn) {
        const outerElements = this.#innerElements.map((element) => element[GET_OUTER_TYPE]());
        const sortOrder = indexRange(outerElements.length);
        if (compareFn) {
            sortOrder.sort((a, b) => compareFn(outerElements[a], outerElements[b]));
        }
        else {
            const stringifiedOuter = outerElements.map(String);
            sortOrder.sort((a, b) => stringifiedOuter[a].localeCompare(stringifiedOuter[b]));
        }
        const innerSlice = this.#innerElements.slice();
        for (let i = 0; i < this.#innerElements.length; i++) {
            this.#innerElements[i] = innerSlice[sortOrder[i]];
        }
        return this.proxy;
    }
    // OuterType[]
    splice(start, deleteCount, ...outerItems) {
        const newInnerItems = outerItems.map(this.#convertOuterTypeToInner);
        const extractedInnerItems = this.#innerElements.splice(start, deleteCount ?? 0, ...newInnerItems);
        return this[BUILD_ARRAY_WRAPPER](...extractedInnerItems);
    }
    // OuterType[]
    unshift(...outerItems) {
        const innerItems = outerItems.map(this.#convertOuterTypeToInner);
        return this.#innerElements.unshift(...innerItems);
    }
    // OuterType[]
    indexOf(searchElement, fromIndex) {
        return this.#innerElements.findIndex(this.#innerFinder.bind(this, searchElement), fromIndex);
    }
    #innerFinder(searchElement, inner) {
        return inner[GET_OUTER_TYPE]() === searchElement;
    }
    // OuterType[]
    lastIndexOf(searchElement, fromIndex) {
        return this.#innerElements.findLastIndex(this.#innerFinder.bind(this, searchElement), fromIndex);
    }
    // OuterType[]
    every(predicate, thisArg) {
        return this.#innerElements.every(this.#innerPredicate.bind(this, predicate), thisArg);
    }
    #innerPredicate(predicate, innerElement, index) {
        return predicate(innerElement[GET_OUTER_TYPE](), index, this.proxy);
    }
    // OuterType[]
    some(predicate, thisArg) {
        return this.#innerElements.some(this.#innerPredicate.bind(this, predicate), thisArg);
    }
    // OuterType[]
    forEach(callbackfn, thisArg) {
        this.#innerElements.forEach((innerValue, index) => callbackfn(innerValue[GET_OUTER_TYPE](), index, this.proxy), thisArg);
    }
    // OuterType[]
    map(callbackfn, thisArg) {
        return this.#innerElements.map((innerValue, index) => callbackfn(innerValue[GET_OUTER_TYPE](), index, this.proxy), thisArg);
    }
    // OuterType[]
    filter(predicate, thisArg) {
        const newElements = this.#innerElements.filter((innerValue, index) => predicate(innerValue[GET_OUTER_TYPE](), index, this.proxy), thisArg);
        return this[BUILD_ARRAY_WRAPPER](...newElements);
    }
    // OuterType[]
    reduce(callbackfn) {
        return this.#innerElements
            .reduce(this.#reducer.bind(this, callbackfn))[GET_OUTER_TYPE]();
    }
    // OuterType[]
    reduceRight(callbackfn) {
        return this.#innerElements
            .reduceRight(this.#reducer.bind(this, callbackfn))[GET_OUTER_TYPE]();
    }
    #reducer(callbackfn, previousInner, currentInner, currentIndex) {
        const previousOuter = previousInner[GET_OUTER_TYPE]();
        const currentOuter = currentInner[GET_OUTER_TYPE]();
        const newOuterType = callbackfn(previousOuter, currentOuter, currentIndex, this.proxy);
        return this[CONVERT_OUTER_TO_INNER](newOuterType);
    }
    // OuterType[]
    find(predicate, thisArg) {
        return this.#innerElements
            .find(this.#finder.bind(this, predicate), thisArg)?.[GET_OUTER_TYPE]();
    }
    // OuterType[]
    findIndex(predicate, thisArg) {
        return this.#innerElements.findIndex(this.#finder.bind(this, predicate), thisArg);
    }
    #finder(outerPredicate, innerValue, index) {
        return outerPredicate(innerValue[GET_OUTER_TYPE](), index, this.proxy);
    }
    // OuterType[]
    fill(outerValue, start, end) {
        const innerValue = this.#convertOuterTypeToInner(outerValue);
        this.#innerElements.fill(innerValue, start, end);
        return this.proxy;
    }
    // OuterType[]
    copyWithin(target, start, end) {
        this.#innerElements.copyWithin(target, start, end);
        return this.proxy;
    }
    // OuterType[]
    *entries() {
        for (const [index, innerValue] of this.#innerElements.entries()) {
            yield [index, innerValue[GET_OUTER_TYPE]()];
        }
    }
    // OuterType[]
    keys() {
        return this.#innerElements.keys();
    }
    // OuterType[]
    values() {
        return this[Symbol.iterator]();
    }
    // OuterType[]
    includes(searchElement, fromIndex) {
        return this.indexOf(searchElement, fromIndex) !== -1;
    }
    // OuterType[]
    flatMap(callback, thisArg) {
        throw new Error("not yet implemented");
    }
    // OuterType[]
    flat(depth) {
        throw new Error("not yet implemented");
    }
    // OuterType[]
    findLast(predicate, thisArg) {
        return this.#innerElements
            .findLast(this.#finder.bind(this, predicate), thisArg)?.[GET_OUTER_TYPE]();
    }
    // OuterType[]
    findLastIndex(predicate, thisArg) {
        return this.#innerElements.findLastIndex(this.#finder.bind(this, predicate), thisArg);
    }
    // OuterType[]
    toReversed() {
        return this.slice().reverse();
    }
    // OuterType[]
    toSorted(compareFn) {
        return this.slice().sort(compareFn);
    }
    // OuterType[]
    toSpliced(start, deleteCount, ...outerItems) {
        const newInnerItems = outerItems.map(this.#convertOuterTypeToInner);
        const allInnerItems = this.#innerElements.toSpliced(start, deleteCount, ...newInnerItems);
        return this[BUILD_ARRAY_WRAPPER](...allInnerItems);
    }
    // OuterType[]
    with(index, outerValue) {
        const innerValue = this[CONVERT_OUTER_TO_INNER](outerValue);
        const innerArray = this.#innerElements.with(index, innerValue);
        return this[BUILD_ARRAY_WRAPPER](...innerArray);
    }
}

class StatementStructuresBase extends WriterStructuresBase {
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        // this is the base class, so do nothing here
    }
    [GET_OUTER_TYPE]() {
        return this.writerFunction;
    }
}

class StatementWithTrivia extends StatementStructuresBase {
    /** @internal */
    static [COPY_FIELDS](source, target) {
        if (Array.isArray(source.leadingTrivia)) {
            target.leadingTrivia.push(...source.leadingTrivia);
        }
        else if (source.leadingTrivia !== undefined) {
            target.leadingTrivia.push(source.leadingTrivia);
        }
        if (Array.isArray(source.trailingTrivia)) {
            target.trailingTrivia.push(...source.trailingTrivia);
        }
        else if (source.trailingTrivia !== undefined) {
            target.trailingTrivia.push(source.trailingTrivia);
        }
    }
    static [WRITE_STATEMENTS_SEQUENCE](keyword, writeExpressions, useBlock, statements, trailingSemi, writer) {
        writer.write(keyword);
        writer.conditionalWrite(writeExpressions !== null || statements.length > 0, " ");
        if (writeExpressions) {
            this.#writeExpressionsSequence(...writeExpressions);
        }
        if (useBlock) {
            writer.block(() => this.writeStatementsSequence(statements, writer));
        }
        else {
            this.writeStatementsSequence(statements, writer);
        }
        writer.conditionalWrite(trailingSemi, ";");
        writer.newLineIfLastNot();
    }
    static writeStatementsSequence(statements, writer) {
        for (const statement of statements) {
            if (isTSMorphStatementStructure(statement)) {
                writer.write(printStructure(statement));
            }
            else {
                statement.writerFunction(writer);
            }
        }
    }
    static #writeExpressionsSequence(expressions, delimiter) {
        throw new Error("not yet implemented");
    }
    /** Leading comments or whitespace. */
    leadingTrivia = [];
    /** Trailing comments or whitespace. */
    trailingTrivia = [];
    /** @internal */
    [WRITER_FUNCTION_KEY](writer) {
        this.#writeTrivia(true, writer);
        this[WRITE_BETWEEN_TRIVIA](writer);
        this.#writeTrivia(false, writer);
    }
    #writeTrivia(isLeading, writer) {
        const iterator = isLeading
            ? this.leadingTrivia
            : this.trailingTrivia;
        let foundFirst = false;
        for (const trivia of iterator) {
            if (foundFirst)
                writer.newLineIfLastNot();
            if (typeof trivia === "function")
                trivia(writer);
            else
                writer.write(trivia);
            foundFirst = true;
        }
    }
}

/**
 * @example `{\n  // other statements\n}`
 */
class BlockStatementImpl extends StatementWithTrivia {
    static clone(source) {
        const target = new BlockStatementImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        target.statementsSequence.push(...StatementStructureClassesMap.cloneArray(source.statementsSequence));
    }
    kind = StatementStructureKind.Block;
    statementsSequence = [];
    [WRITE_BETWEEN_TRIVIA](writer) {
        writer.block(() => {
            StatementWithTrivia.writeStatementsSequence(this.statementsSequence, writer);
        });
    }
}
StatementStructureClassesMap.set(StatementStructureKind.Block, BlockStatementImpl);

var KeywordStatementEnum;
(function (KeywordStatementEnum) {
    KeywordStatementEnum["Break"] = "break";
    KeywordStatementEnum["Continue"] = "continue";
    KeywordStatementEnum["Debugger"] = "debugger";
    KeywordStatementEnum["Empty"] = "";
})(KeywordStatementEnum || (KeywordStatementEnum = {}));
/**
 * @example `break;`
 */
class KeywordStatementImpl extends StatementWithTrivia {
    static clone(source) {
        const target = new KeywordStatementImpl(source.keyword);
        this[COPY_FIELDS](source, target);
        return target;
    }
    kind = StatementStructureKind.Keyword;
    keyword;
    label;
    constructor(keyword, label) {
        super();
        this.keyword = keyword;
        this.label = label;
    }
    [WRITE_BETWEEN_TRIVIA](writer) {
        writer.writeLine(this.keyword + (this.label ? " " + this.label : "") + ";");
    }
}
StatementStructureClassesMap.set(StatementStructureKind.Block, KeywordStatementImpl);

/** For unparsed strings the user provides.  You should never need to construct these manually.  */
class UnknownStringStatementImpl extends StatementStructuresBase {
    static clone(other) {
        return new UnknownStringStatementImpl(other.statement);
    }
    statement;
    kind = StatementStructureKind.UnknownString;
    constructor(statement) {
        super();
        this.statement = statement;
    }
    [WRITER_FUNCTION_KEY](writer) {
        writer.write(this.statement);
    }
    [GET_OUTER_TYPE]() {
        return this.statement;
    }
}
StatementStructureClassesMap.set(StatementStructureKind.UnknownString, UnknownStringStatementImpl);

function convertStatementNode(statementNode, structureImplToNodeMap, tsMorphStatementResolver) {
    if (Node.isClassDeclaration(statementNode) ||
        Node.isEnumDeclaration(statementNode) ||
        Node.isExportAssignment(statementNode) ||
        Node.isExportDeclaration(statementNode) ||
        Node.isFunctionDeclaration(statementNode) ||
        Node.isImportDeclaration(statementNode) ||
        Node.isInterfaceDeclaration(statementNode) ||
        Node.isModuleDeclaration(statementNode) ||
        Node.isTypeAliasDeclaration(statementNode) ||
        Node.isVariableStatement(statementNode)) {
        const descendantData = tsMorphStatementResolver(statementNode);
        const structure = descendantData.fill();
        for (const [descendantStructure, descendantNode,] of descendantData.augmentedStructureToNodeMap.entries()) {
            structureImplToNodeMap.set(descendantStructure, descendantNode);
        }
        return structure;
    }
    const recursionCallback = (statementNode) => convertStatementNode(statementNode, structureImplToNodeMap, tsMorphStatementResolver);
    let structure;
    if (Node.isBlock(statementNode)) {
        structure = new BlockStatementImpl();
        const childNodes = statementNode.getStatementsWithComments();
        structure.statementsSequence.push(...childNodes.map(recursionCallback));
    }
    else if (Node.isBreakStatement(statementNode)) {
        const label = statementNode.getLabel()?.getText();
        structure = new KeywordStatementImpl(KeywordStatementEnum.Break, label);
    }
    else if (Node.isContinueStatement(statementNode)) {
        const label = statementNode.getLabel()?.getText();
        structure = new KeywordStatementImpl(KeywordStatementEnum.Continue, label);
    }
    else if (Node.isDebuggerStatement(statementNode)) {
        structure = new KeywordStatementImpl(KeywordStatementEnum.Debugger);
    }
    else if (Node.isEmptyStatement(statementNode)) {
        structure = new KeywordStatementImpl(KeywordStatementEnum.Empty);
    }
    else {
        structure = new UnknownStringStatementImpl(statementNode.getFullText());
    }
    if (structure.kind !== StatementStructureKind.UnknownString)
        ;
    structureImplToNodeMap.set(structure, statementNode);
    return structure;
}

// This file is generated.  Do not edit.  See ../../build/structureToSyntax.ts instead.
const StructureKindToSyntaxKindMap = new Map([
    [StructureKind.Class, SyntaxKind.ClassDeclaration],
    [StructureKind.ClassStaticBlock, SyntaxKind.ClassStaticBlockDeclaration],
    [StructureKind.Constructor, SyntaxKind.Constructor],
    [StructureKind.ConstructorOverload, SyntaxKind.Constructor],
    [StructureKind.GetAccessor, SyntaxKind.GetAccessor],
    [StructureKind.Method, SyntaxKind.MethodDeclaration],
    [StructureKind.MethodOverload, SyntaxKind.MethodDeclaration],
    [StructureKind.Property, SyntaxKind.PropertyDeclaration],
    [StructureKind.SetAccessor, SyntaxKind.SetAccessor],
    [StructureKind.Decorator, SyntaxKind.Decorator],
    [StructureKind.JSDoc, SyntaxKind.JSDoc],
    // no SyntaxKind found for StructureKind.JSDocTag
    [StructureKind.Enum, SyntaxKind.EnumDeclaration],
    [StructureKind.EnumMember, SyntaxKind.EnumMember],
    [StructureKind.PropertyAssignment, SyntaxKind.PropertyAssignment],
    [StructureKind.ShorthandPropertyAssignment, SyntaxKind.ShorthandPropertyAssignment],
    [StructureKind.SpreadAssignment, SyntaxKind.SpreadAssignment],
    [StructureKind.Function, SyntaxKind.FunctionDeclaration],
    [StructureKind.FunctionOverload, SyntaxKind.FunctionDeclaration],
    [StructureKind.Parameter, SyntaxKind.Parameter],
    [StructureKind.CallSignature, SyntaxKind.CallSignature],
    [StructureKind.ConstructSignature, SyntaxKind.ConstructSignature],
    [StructureKind.IndexSignature, SyntaxKind.IndexSignature],
    [StructureKind.Interface, SyntaxKind.InterfaceDeclaration],
    [StructureKind.MethodSignature, SyntaxKind.MethodSignature],
    [StructureKind.PropertySignature, SyntaxKind.PropertySignature],
    [StructureKind.JsxAttribute, SyntaxKind.JsxAttribute],
    [StructureKind.JsxElement, SyntaxKind.JsxElement],
    [StructureKind.JsxSelfClosingElement, SyntaxKind.JsxSelfClosingElement],
    [StructureKind.JsxSpreadAttribute, SyntaxKind.JsxSpreadAttribute],
    [StructureKind.ExportAssignment, SyntaxKind.ExportAssignment],
    [StructureKind.ExportDeclaration, SyntaxKind.ExportDeclaration],
    [StructureKind.ExportSpecifier, SyntaxKind.ExportSpecifier],
    [StructureKind.ImportAttribute, SyntaxKind.ImportAttribute],
    [StructureKind.ImportDeclaration, SyntaxKind.ImportDeclaration],
    [StructureKind.ImportSpecifier, SyntaxKind.ImportSpecifier],
    [StructureKind.Module, SyntaxKind.ModuleDeclaration],
    [StructureKind.SourceFile, SyntaxKind.SourceFile],
    [StructureKind.VariableStatement, SyntaxKind.VariableStatement],
    [StructureKind.TypeAlias, SyntaxKind.TypeAliasDeclaration],
    [StructureKind.TypeParameter, SyntaxKind.TypeParameter],
    [StructureKind.VariableDeclaration, SyntaxKind.VariableDeclaration],
]);

//#region move structure overloads inside their parent structures
/**
 * Remove function overloads preceding a function.
 * @param structure - The structure direct from ts-morph to clean up.
 * @internal
 */
function fixFunctionOverloads(structure) {
    if (Structure.isStatemented(structure) &&
        Array.isArray(structure.statements)) {
        structure.statements = structure.statements.filter(excludeFunctionOverloads);
        const wrapper = {
            lastCallable: undefined,
        };
        structure.statements = structure.statements.reduceRight((collectedStatements, statement) => {
            return prependOverloadsOfKindInside(StructureKind.Function, wrapper, collectedStatements, statement);
        }, []);
    }
    else if (structure.kind === StructureKind.Class) {
        if (structure.methods && structure.methods.length > 0) {
            const wrapper = {
                lastCallable: undefined,
            };
            structure.methods = structure.methods.reduceRight((collectedMethods, method) => {
                return prependOverloadsOfKindInside(StructureKind.Method, wrapper, collectedMethods, method);
            }, []);
        }
        if (structure.ctors && structure.ctors.length > 0) {
            const wrapper = {
                lastCallable: undefined,
            };
            structure.ctors = structure.ctors.reduceRight((collectedConstructors, ctor) => {
                return prependOverloadsOfKindInside(StructureKind.Constructor, wrapper, collectedConstructors, ctor);
            }, []);
        }
    }
    forEachStructureChild(structure, fixFunctionOverloads);
}
class CallableDescription {
    isStatic;
    kind;
    name;
    structure;
    constructor(structure) {
        this.isStatic =
            structure.kind === StructureKind.Method && (structure.isStatic ?? false);
        this.kind = structure.kind;
        this.name =
            structure.kind === StructureKind.Constructor
                ? "constructor"
                : structure.name;
        this.structure = structure;
    }
    isEquivalent(other) {
        return (this.isStatic === other.isStatic &&
            this.kind === other.kind &&
            this.name === other.name);
    }
}
function excludeFunctionOverloads(statement) {
    return (typeof statement !== "object" ||
        statement.kind !== StructureKind.FunctionOverload);
}
function prependOverloadsOfKindInside(matchKind, lastCallableWrapper, collectedFromBack, statement) {
    if (typeof statement !== "object") {
        collectedFromBack.unshift(statement);
        lastCallableWrapper.lastCallable = undefined;
        return collectedFromBack;
    }
    if (statement.kind !== matchKind) {
        collectedFromBack.unshift(statement);
        lastCallableWrapper.lastCallable = undefined;
        return collectedFromBack;
    }
    const callable = statement;
    if (callable.kind !== StructureKind.Constructor &&
        callable.name === undefined) {
        collectedFromBack.unshift(statement);
        lastCallableWrapper.lastCallable = undefined;
        return collectedFromBack;
    }
    const description = new CallableDescription(callable);
    if (lastCallableWrapper.lastCallable === undefined) {
        collectedFromBack.unshift(statement);
        lastCallableWrapper.lastCallable = description;
        return collectedFromBack;
    }
    if (description.isEquivalent(lastCallableWrapper.lastCallable) === false) {
        collectedFromBack.unshift(statement);
        lastCallableWrapper.lastCallable = description;
        return collectedFromBack;
    }
    assert(statement.overloads === undefined || statement.overloads.length === 0, "why does a function with the same name in this statement block have overloads?");
    assert(statement.statements === undefined || statement.statements.length === 0, "why does a function with the same name in this statement block have statements?");
    if (statement.kind === StructureKind.Method) {
        assert(statement.decorators === undefined || statement.decorators.length === 0, "why does a method with the same name in this statement block have decorators?");
    }
    // the statement is actually an overload
    const { structure: parentStructure } = lastCallableWrapper.lastCallable;
    parentStructure.overloads ??= [];
    if (parentStructure.kind === StructureKind.Function) {
        assert.equal(statement.kind, StructureKind.Function);
        prependOverload(parentStructure, statement, StructureKind.FunctionOverload);
        Reflect.deleteProperty(statement, "name");
    }
    else if (parentStructure.kind === StructureKind.Method) {
        assert.equal(statement.kind, StructureKind.Method);
        prependOverload(parentStructure, statement, StructureKind.MethodOverload);
        delete statement.decorators;
        Reflect.deleteProperty(statement, "name");
    }
    else if (parentStructure.kind === StructureKind.Constructor) {
        assert.equal(statement.kind, StructureKind.Constructor);
        prependOverload(parentStructure, statement, StructureKind.ConstructorOverload);
    }
    return collectedFromBack;
}
function prependOverload(parentStructure, overloadStructure, kind) {
    delete overloadStructure.statements;
    delete overloadStructure.overloads;
    const overload = overloadStructure;
    overload.kind = kind;
    parentStructure.overloads ||= [];
    parentStructure.overloads.unshift(overload);
    return overload;
}
//#endregion move structure overloads inside their parent structures
function getOverloadIndex(node) {
    const kind = node.getKind();
    let matchingNodes = node
        .getParentOrThrow()
        .getChildrenOfKind(kind);
    switch (kind) {
        case SyntaxKind.Constructor:
            matchingNodes = matchingNodes.slice();
            break;
        case SyntaxKind.FunctionDeclaration: {
            const name = node.getName();
            if (name === undefined)
                return -1;
            matchingNodes = matchingNodes.filter((n) => n.getName() === name);
            break;
        }
        case SyntaxKind.MethodDeclaration: {
            const name = node.getName();
            const isStatic = node.isStatic();
            matchingNodes = matchingNodes.filter((n) => n.isStatic() === isStatic && n.getName() === name);
            break;
        }
    }
    matchingNodes.pop();
    return matchingNodes.indexOf(node);
}

var _a$3;
// #endregion preamble
/**
 * @internal
 *
 * Iterate over descendant nodes, then over descendant structures, and finally map each structure to a node.
 *
 * @remarks
 *
 * Here's how this works:
 *
 * 1. Each node gets an almost unique hash.  I store the node and hash in `#nodeSetsByHash`.
 * 2. Each structure gets an unique hash.  I store the structure's hash in `#structureToHash`.
 * 3. From each structure, I compute an equivalent node hash.  Then I look up the hash in `#nodeSetsByHash`
 *    and pull the first node from the resulting set, as a match.
 *
 * That said, this code is fragile.  There are nuances to structure and node traversals which I
 * have had to find via debugging, and I only have my tests to make sure it is correct.  Changes to either
 * TypeScript or ts-morph could break this easily.
 *
 * Hashes I generate are internal to this class, so if I need to change the hash, I can.
 */
class BaseStructureAndNodeData {
    static #knownSyntaxKinds = new Set(StructureKindToSyntaxKindMap.values());
    structureToNodeMap = new Map();
    // #region private fields, and life-cycle.
    #rootNode;
    rootStructure;
    /** The structures we haven't matched yet,  This must be empty at the end of the run. */
    #unusedStructures = new Set();
    /** The root node and its descendants. */
    #unusedNodes = new Set();
    #hashToStructureMap = new Map();
    #structureToHash = new Map();
    #structureToParent = new Map();
    #nodeSetsByHash = new Map();
    #nodeToHash = new Map();
    #hashCounter = new Map();
    constructor(nodeWithStructures) {
        this.#rootNode = nodeWithStructures;
        this.rootStructure = null;
    }
    fill() {
        try {
            this.#collectDescendantNodes(this.#rootNode, "");
            const rootStructure = this.#rootNode.getStructure();
            fixFunctionOverloads(rootStructure);
            this.rootStructure = this.upgradeRootStructure(rootStructure);
            this.collectDescendantStructures(this.rootStructure, "");
            this.#unusedStructures.forEach((value) => this.mapStructureToNode(value));
            assert(this.#unusedStructures.size === 0, "we should've resolved every structure");
            this.#cleanup();
            return this.rootStructure;
        }
        catch (ex) {
            const sourceFile = this.#rootNode.getSourceFile();
            const location = sourceFile.getFilePath();
            throw new Error("failed to build structure from file " + location, {
                cause: ex,
            });
        }
    }
    upgradeRootStructure(rootStructure) {
        return rootStructure;
    }
    #cleanup() {
        this.#unusedNodes.clear();
        this.#unusedStructures.clear();
        this.#hashToStructureMap.clear();
        this.#structureToHash.clear();
        this.#structureToParent.clear();
        this.#nodeSetsByHash.clear();
        this.#nodeToHash.clear();
        this.#hashCounter.clear();
    }
    // #endregion private fields, and life-cycle.
    // #region node traversal
    /**
     * Generate a hash for each child, and call this function for each child node.
     * @param node - the node we are visiting.
     * @param hash - the parent node's hash.
     *
     * @remarks
     * Each node's hash will be the parent hash, then a slash, then the return from `this.#hashNodeLocal()`.
     */
    #collectDescendantNodes = (node, hash) => {
        const kind = node.getKind();
        // Build the node hash, and register the node.
        if (_a$3.#knownSyntaxKinds.has(kind) &&
            this.#nodeToHash.has(node) === false) {
            const localHash = this.#hashNodeLocal(node);
            assert(localHash, "this.hashNodeLocal() must return a non-empty string");
            hash += "/" + localHash;
            assert.doesNotMatch(localHash, /^\//, "local hash part must not start with a slash: " + localHash);
            this.#nodeToHash.set(node, hash);
            if (!this.#nodeSetsByHash.has(hash)) {
                this.#nodeSetsByHash.set(hash, new Set());
            }
            const nodeSet = this.#nodeSetsByHash.get(hash);
            nodeSet.add(node);
            this.#unusedNodes.add(node);
        }
        // Visit child nodes, recursively, with the resolved hash.
        if (Node.isJSDocable(node)) {
            this.#collectJSDocableNodes(node, hash);
        }
        switch (kind) {
            case SyntaxKind.ClassDeclaration: {
                const nodeAsClass = node.asKindOrThrow(SyntaxKind.ClassDeclaration);
                this.#collectClassFields(nodeAsClass, hash);
                break;
            }
        }
        node.forEachChild((child) => this.#collectDescendantNodes(child, hash));
    };
    /**
     * Get the hash for a node's local part (meaning without parent hashing).
     *
     * @param node - the node to hash.
     * @returns the hash part for this node.
     *
     * @remarks
     * The current format is `${node.getKindName}:${node.getName()}(/overload:1)?`
     */
    #hashNodeLocal(node) {
        let hash = this.#nodeToHash.get(node) ?? "";
        if (!hash) {
            hash = node.getKindName().toString();
            if (Node.isNamed(node) ||
                Node.isNameable(node) ||
                Node.isPropertyNamed(node) ||
                Node.isBindingNamed(node) ||
                Node.isImportSpecifier(node) ||
                Node.isExportSpecifier(node) ||
                Node.isDecorator(node) ||
                Node.isModuleDeclaration(node) ||
                false) {
                const name = node.getName();
                if (name)
                    hash += ":" + name;
            }
            /* TypeScript has every overloadable as sibling nodes, and instances of the same class.
             * ConstructorDeclaration (overload 1),
             * ConstructorDeclaration (overload 2),
             * ConstructorDeclaration (not an overload)
             *
             * ts-morph structures have the overloads as child structures of the non-overload structure.
             * ConstructorDeclarationStructure (not an overload)
             *   ConstructorDeclarationOverloadStructure (overload 1)
             *   ConstructorDeclarationOverloadStructure (overload 2)
             *
             * The hashes have to reflect this pattern.
             *
             * node.isOverload() lies to us for type definition files.
             */
            if (hash && Node.isOverloadable(node)) {
                let overloadIndex = NaN;
                if (Node.isConstructorDeclaration(node) ||
                    Node.isMethodDeclaration(node) ||
                    Node.isFunctionDeclaration(node)) {
                    overloadIndex = getOverloadIndex(node);
                }
                else {
                    assert(false, "what kind of node is this? " +
                        node.getStartLineNumber() +
                        ":" +
                        node.getStartLinePos());
                }
                if (overloadIndex > -1) {
                    hash += "/overload:" + overloadIndex;
                }
            }
        }
        return hash;
    }
    #collectClassFields(node, hash) {
        const childNodes = [
            // .getMembers() visits nodes we will otherwise visit later.
            ...node.getProperties(),
        ];
        childNodes.forEach((child) => this.#collectDescendantNodes(child, hash));
    }
    #collectJSDocableNodes(node, hash) {
        const childNodes = node.getJsDocs();
        childNodes.forEach((child) => this.#collectDescendantNodes(child, hash));
    }
    // #endregion node traversal
    // #region structure traversal
    /**
     * Generate a hash for each structure, and call this function for each child structure.
     *
     * @param structure - the structure we are visiting.
     * @param hash - the parent structure's hash.
     *
     * @remarks
     * Each structure's hash will be the parent hash, then a slash, then the return from `this.#hashStructureLocal()`.
     * Structure hashes are unique.
     */
    collectDescendantStructures(structure, hash) {
        if (structure.kind === StructureKind.JSDocTag)
            return;
        hash += "/" + this.#hashStructureLocal(structure);
        this.#structureToHash.set(structure, hash);
        this.#hashToStructureMap.set(hash, structure);
        this.#unusedStructures.add(structure);
        /* forEachStructureChild hits function overloads before the function implementation.
         * The overloads appear on the function structure's overloads property.
         * So, I defer them to a later recursion loop.
         */
        forEachStructureChild(structure, (child) => {
            if (child.kind === StructureKind.FunctionOverload)
                return;
            this.#structureToParent.set(child, structure);
            this.collectDescendantStructures(child, hash);
        });
        if (structure.kind === StructureKind.Function &&
            structure.overloads?.length) {
            structure.overloads.forEach((child) => {
                const overloadStructure = child;
                overloadStructure.kind = StructureKind.FunctionOverload;
                this.#structureToParent.set(overloadStructure, structure);
                this.collectDescendantStructures(overloadStructure, hash);
            });
        }
    }
    /**
     * Get the hash for a structure.
     * @param structure - the structure to hash.
     * @returns the hash part for this structure.
     *
     * @remarks
     * The current format is `${StructureKind[structure.kind]}:${structure.name}#${number}}`.
     */
    #hashStructureLocal(structure) {
        let hash = this.#structureToHash.get(structure) ?? "";
        if (!hash) {
            hash = StructureKind[structure.kind];
            if ("name" in structure) {
                hash += ":" + structure.name?.toString();
            }
            hash = this.#appendCounterPostfix(hash);
        }
        return hash;
    }
    #appendCounterPostfix(hash) {
        let count = this.#hashCounter.get(hash) ?? 0;
        this.#hashCounter.set(hash, ++count);
        return hash + "#" + count;
    }
    // #endregion structure traversal
    // #region structure-to-node
    mapStructureToNode(structure) {
        const structureHash = this.#hashStructureLocal(structure);
        const nodeHash = this.#createNodeHashFromStructure(structure);
        assert(nodeHash.includes("//") === false, "node hash must not contain two consecutive slashes: " + nodeHash);
        // these are outside the statement block for debugging purposes.
        let parentNode = null;
        let parentNodeHash = "";
        if (structure !== this.rootStructure) {
            const parentStructure = this.#structureToParent.get(structure);
            assert(parentStructure, "must have a parent structure");
            parentNode = this.structureToNodeMap.get(parentStructure) ?? null;
            assert(parentNode, "must find a parent node");
            parentNodeHash = this.#nodeToHash.get(parentNode);
            assert(parentNodeHash, "must find a hash for a parent node");
        }
        const candidateNodes = this.#nodeSetsByHash.get(nodeHash);
        if (!candidateNodes || candidateNodes.size === 0) {
            /* We didn't match the structure to an existing node.  Probable causes of failure:
            1. iterating over the nodes, we hit the target node with a different parent node than we expected.  `#collectDescendantNodes()`
            2. Iterating over the structures, we hit the target structure with a different parent structure. `#collectDescendantStructures()`.
            3. The node hash from the structure is wrong.  `#createNodeHashFromStructure()`.
            */
            let parentMsg;
            const sourceFile = this.#rootNode.getSourceFile();
            if (parentNode) {
                const { line, column } = sourceFile.getLineAndColumnAtPos(parentNode.getPos());
                parentMsg = `, parent at ${sourceFile.getFilePath()} line ${line} column ${column}`;
            }
            else {
                parentMsg = `, at ${sourceFile.getFilePath()}`;
            }
            assert(false, `Expected candidate node to exist, structureHash = "${structureHash}", nodeHash = "${nodeHash}"${parentMsg}`);
        }
        // First-in, first-out set, so map the first node and exit.
        for (const node of candidateNodes) {
            this.structureToNodeMap.set(structure, node);
            this.#hashToStructureMap.delete(structureHash);
            this.#unusedStructures.delete(structure);
            this.#unusedNodes.delete(node);
            candidateNodes.delete(node);
            break;
        }
    }
    /**
     * Create a node hash for a structure, equivalent to the original node's hash.
     *
     * @param structure - the structure to hash
     * @returns a candidate node hash.
     */
    #createNodeHashFromStructure(structure) {
        let parentHash = "";
        let parentStructure;
        if (structure !== this.rootStructure) {
            parentStructure = this.#structureToParent.get(structure);
            const parentNode = this.structureToNodeMap.get(parentStructure);
            const parentHashTemp = this.#nodeToHash.get(parentNode);
            assert(parentHashTemp !== undefined, "must have a parent hash");
            parentHash = parentHashTemp;
        }
        let localKind = SyntaxKind[StructureKindToSyntaxKindMap.get(structure.kind)];
        // Sometimes TypeScript assigned the same syntax kind number to multiple strings in the SyntaxKind enum...
        if (localKind === "JSDocComment")
            localKind = "JSDoc";
        if (localKind === "FirstStatement")
            localKind = "VariableStatement";
        if (StructureKind[structure.kind].endsWith("Overload")) {
            assert(parentStructure &&
                "overloads" in parentStructure &&
                Array.isArray(parentStructure.overloads), "must find the overload index in the parent structure");
            localKind =
                "overload:" +
                    parentStructure.overloads.indexOf(structure);
        }
        let hash = parentHash + "/" + localKind;
        if ("name" in structure)
            hash += ":" + structure.name?.toString();
        return hash;
    }
}
_a$3 = BaseStructureAndNodeData;

// #region preamble
class AugmentedStructureAndNodeData extends BaseStructureAndNodeData {
    augmentedStructureToNodeMap;
    #unresolvedStatementIndices = new Map();
    #tsMorphStatementResolver;
    constructor(nodeWithStructures) {
        super(nodeWithStructures);
        this.augmentedStructureToNodeMap = this.structureToNodeMap;
        this.#tsMorphStatementResolver = (statement) => {
            return new AugmentedStructureAndNodeData(statement);
        };
    }
    fill() {
        return super.fill();
    }
    upgradeRootStructure(rootStructure) {
        return StructureClassesMap.get(rootStructure.kind).clone(rootStructure);
    }
    collectDescendantStructures(structure, hash) {
        super.collectDescendantStructures(structure, hash);
        if (isStatementedStructure(structure)) {
            const unresolvedIndices = [];
            for (let index = 0; index < structure.statements.length; index++) {
                const statement = structure.statements[index];
                if (typeof statement === "string") {
                    unresolvedIndices.push(index);
                }
            }
            if (unresolvedIndices.length) {
                this.#unresolvedStatementIndices.set(structure, unresolvedIndices);
            }
        }
    }
    mapStructureToNode(structure) {
        super.mapStructureToNode(structure);
        if (isStatementedStructure(structure)) {
            const unresolvedIndices = this.#unresolvedStatementIndices.get(structure);
            if (!unresolvedIndices)
                return;
            const { statementsSequence } = structure;
            const statementedNode = this.augmentedStructureToNodeMap.get(structure);
            assert(Node.isStatemented(statementedNode));
            const statementNodes = statementedNode.getStatements();
            for (const index of unresolvedIndices) {
                const statementNode = statementNodes[index];
                const resolvedStatement = convertStatementNode(statementNode, this.augmentedStructureToNodeMap, this.#tsMorphStatementResolver);
                if (resolvedStatement) {
                    statementsSequence[index] = resolvedStatement;
                }
                this.augmentedStructureToNodeMap.set(statementsSequence[index], statementNode);
            }
            this.#unresolvedStatementIndices.delete(structure);
        }
    }
}

/**
 * Get structures for a node and its descendants.
 * @param nodeWithStructures - The node.
 * @returns a map of structures to their original nodes.
 * @internal
 */
function structureImplToNodeMap(nodeWithStructures) {
    const data = new AugmentedStructureAndNodeData(nodeWithStructures);
    const rootStructure = data.fill();
    return {
        map: data.augmentedStructureToNodeMap,
        rootStructure,
    };
}

// #region preamble
/**
 * Build type structures for structures with types.
 * @param structureMap - the map of structures to original nodes.
 * @param userConsole - a callback for conversion failures.
 * @param subStructureResolver - when we discover a node with its own structures to investigate.
 * @param converter - a callback to convert a type node to a type structure.
 * @returns the messages and nodes where conversion fails.
 *
 * This is really a routing mechanism.  For each node, it determines which type
 * nodes we need to create type structures for, then passes them off to the
 * converter to generate the type structure.  Finally, it assigns the resulting
 * type structure to the appropriate structure field.
 */
function buildTypesForStructures(structureMap, userConsole, subStructureResolver, converter) {
    const failures = [];
    function consoleTrap(message, failingNode) {
        userConsole(message, failingNode);
        failures.push({ message, failingNode });
    }
    for (const [structure, node] of structureMap) {
        switch (structure.kind) {
            case StructureKind.Parameter:
            case StructureKind.Property:
            case StructureKind.PropertySignature:
            case StructureKind.TypeAlias:
            case StructureKind.VariableDeclaration: {
                assert(Node.isTyped(node), "we should have a typed node");
                convertTypeField(structure, node, consoleTrap, subStructureResolver, converter);
                break;
            }
            case StructureKind.IndexSignature: {
                assert(Node.isIndexSignatureDeclaration(node), "we should have an index signature node");
                convertKeyTypeField(structure, node, consoleTrap, subStructureResolver, converter);
                // fall through to returnTypeStructure builder
            }
            case StructureKind.CallSignature:
            case StructureKind.Constructor:
            case StructureKind.ConstructorOverload:
            case StructureKind.ConstructSignature:
            case StructureKind.Function:
            case StructureKind.FunctionOverload:
            case StructureKind.GetAccessor:
            case StructureKind.Method:
            case StructureKind.MethodOverload:
            case StructureKind.MethodSignature:
            case StructureKind.SetAccessor: {
                assert(Node.isReturnTyped(node), "we should have a return-typed node");
                convertReturnTypeField(structure, node, consoleTrap, subStructureResolver, converter);
                break;
            }
            case StructureKind.TypeParameter: {
                assert(Node.isTypeParameterDeclaration(node), "we should have a type parameter declaration");
                convertConstraintField(structure, node, consoleTrap, subStructureResolver, converter);
                convertDefaultField(structure, node, consoleTrap, subStructureResolver, converter);
                break;
            }
            case StructureKind.Class: {
                assert(Node.isClassDeclaration(node), "we should have a class declaration");
                convertExtendsFieldForClass(structure, node, consoleTrap, subStructureResolver, converter);
                structure.implementsSequence.length = 0;
                const implementsTypeNodes = node.getImplements();
                implementsTypeNodes.forEach((implementsTypeNode) => {
                    convertImplementsTypeNodeForClass(structure, implementsTypeNode, consoleTrap, subStructureResolver, converter);
                });
                break;
            }
            case StructureKind.Interface: {
                assert(Node.isInterfaceDeclaration(node), "we should have an interface declaration");
                structure.extendsSequence.length = 0;
                const extendsTypeNodes = node.getExtends();
                extendsTypeNodes.forEach((extendsTypeNode) => {
                    convertExtendsTypeNodeForInterface(structure, extendsTypeNode, consoleTrap, subStructureResolver, converter);
                });
                break;
            }
        }
    }
    return failures;
}
function convertTypeField(structure, node, consoleTrap, subStructureResolver, converter) {
    runConversion(node.getTypeNode(), consoleTrap, subStructureResolver, converter, (typeStructure) => (structure.typeStructure = typeStructure));
}
function convertKeyTypeField(structure, node, consoleTrap, subStructureResolver, converter) {
    runConversion(node.getKeyTypeNode(), consoleTrap, subStructureResolver, converter, (typeStructure) => (structure.keyTypeStructure = typeStructure));
}
function convertReturnTypeField(structure, node, consoleTrap, subStructureResolver, converter) {
    runConversion(node.getReturnTypeNode(), consoleTrap, subStructureResolver, converter, (typeStructure) => (structure.returnTypeStructure = typeStructure));
}
function convertConstraintField(structure, node, consoleTrap, subStructureResolver, converter) {
    runConversion(node.getConstraint(), consoleTrap, subStructureResolver, converter, (typeStructure) => (structure.constraintStructure = typeStructure));
}
function convertDefaultField(structure, node, consoleTrap, subStructureResolver, converter) {
    runConversion(node.getDefault(), consoleTrap, subStructureResolver, converter, (typeStructure) => (structure.defaultStructure = typeStructure));
}
function convertExtendsFieldForClass(structure, node, consoleTrap, subStructureResolver, converter) {
    runConversion(node.getExtends(), consoleTrap, subStructureResolver, converter, (typeStructure) => (structure.extendsStructure = typeStructure));
}
function convertImplementsTypeNodeForClass(structure, typeNode, consoleTrap, subStructureResolver, converter) {
    runConversion(typeNode, consoleTrap, subStructureResolver, converter, (typeStructure) => structure.implementsSequence.push(typeStructure));
}
function convertExtendsTypeNodeForInterface(structure, typeNode, consoleTrap, subStructureResolver, converter) {
    runConversion(typeNode, consoleTrap, subStructureResolver, converter, (typeStructure) => structure.extendsSequence.push(typeStructure));
}
/**
 * Attempt to convert one type node to a type structure.
 * @param typeNode - the type node.  May be undefined, in which case this is a no-op.
 * @param consoleTrap - a callback for conversion failures.
 * @param subStructureResolver - when we discover a node with its own structures to investigate.
 * @param converter - a callback to convert a type node to a type structure.
 * @param callback - internal callback to use the returned type structure.
 * @returns
 *
 * @internal
 */
function runConversion(typeNode, consoleTrap, subStructureResolver, converter, callback) {
    if (!typeNode)
        return;
    const typeStructure = converter(typeNode, consoleTrap, subStructureResolver);
    if (typeStructure)
        callback(typeStructure);
}

class TypeStructureClassesMapClass extends Map {
    clone(structure) {
        return this.get(structure.kind).clone(structure);
    }
    cloneArray(structures) {
        return structures.map((structure) => this.clone(structure));
    }
}
const TypeStructureClassesMap = new TypeStructureClassesMapClass();

class TypeStructuresBase extends WriterStructuresBase {
    /** @internal */
    *[STRUCTURE_CHILDREN]() { }
    [GET_OUTER_TYPE]() {
        return this.writerFunction;
    }
}

/**
 * `boolean[]`
 *
 * @see `IndexedAccessTypeStructureImpl` for `Foo["index"]`
 * @see `TupleTypeStructureImpl` for `[number, boolean]`
 */
class ArrayTypeStructureImpl extends TypeStructuresBase {
    static clone(other) {
        return new ArrayTypeStructureImpl(TypeStructureClassesMap.clone(other.objectType));
    }
    kind = TypeStructureKind.Array;
    objectType;
    constructor(objectType) {
        super();
        this.objectType = objectType;
    }
    /** @internal */
    [WRITER_FUNCTION_KEY](writer) {
        this.objectType.writerFunction(writer);
        writer.write("[]");
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        yield this.objectType;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Array, ArrayTypeStructureImpl);

// #endregion preamble
/**
 * Literals (boolean, number, string, void, etc.), without quotes, brackets, or
 * anything else around them.  Leaf nodes.
 */
class LiteralTypeStructureImpl extends TypeStructuresBase {
    static #cache = new Map();
    /**
     * Gets a singleton `LiteralTypeStructureImpl` for the given name.
     */
    static get(name) {
        if (name === "")
            throw new Error("the empty string is not a legal literal type structure");
        if (!this.#cache.has(name)) {
            this.#cache.set(name, new LiteralTypeStructureImpl(name));
        }
        return this.#cache.get(name);
    }
    static clone(other) {
        return LiteralTypeStructureImpl.get(other.stringValue);
    }
    kind = TypeStructureKind.Literal;
    stringValue;
    constructor(literal) {
        super();
        this.stringValue = literal;
        Reflect.defineProperty(this, "stringValue", {
            writable: false,
            configurable: false,
        });
    }
    /** @internal */
    [WRITER_FUNCTION_KEY](writer) {
        writer.write(this.stringValue);
    }
    [GET_OUTER_TYPE]() {
        return this.stringValue;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Literal, LiteralTypeStructureImpl);

/** `checkType` extends `extendsType` ? `trueType` : `falseType` */
class ConditionalTypeStructureImpl extends TypeStructuresBase {
    static clone(other) {
        const parts = {
            checkType: TypeStructureClassesMap.clone(other.checkType),
            extendsType: TypeStructureClassesMap.clone(other.extendsType),
            trueType: TypeStructureClassesMap.clone(other.trueType),
            falseType: TypeStructureClassesMap.clone(other.falseType),
        };
        return new ConditionalTypeStructureImpl(parts);
    }
    kind = TypeStructureKind.Conditional;
    checkType;
    extendsType;
    trueType;
    falseType;
    constructor(conditionalParts) {
        super();
        this.checkType =
            conditionalParts.checkType ?? LiteralTypeStructureImpl.get("never");
        this.extendsType =
            conditionalParts.extendsType ?? LiteralTypeStructureImpl.get("never");
        this.trueType =
            conditionalParts.trueType ?? LiteralTypeStructureImpl.get("never");
        this.falseType =
            conditionalParts.falseType ?? LiteralTypeStructureImpl.get("never");
    }
    /** @internal */
    [WRITER_FUNCTION_KEY](writer) {
        this.checkType.writerFunction(writer);
        writer.write(" extends ");
        this.extendsType.writerFunction(writer);
        writer.write(" ? ");
        this.trueType.writerFunction(writer);
        writer.write(" : ");
        this.falseType.writerFunction(writer);
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        if (typeof this.checkType === "object")
            yield this.checkType;
        if (typeof this.extendsType === "object")
            yield this.extendsType;
        if (typeof this.trueType === "object")
            yield this.trueType;
        if (typeof this.falseType === "object")
            yield this.falseType;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Conditional, ConditionalTypeStructureImpl);

// #endregion preamble
/** Just a parameter name and type for a `FunctionTypeStructureImpl`. */
class ParameterTypeStructureImpl extends TypeStructuresBase {
    static clone(other) {
        let typeClone;
        if (other.typeStructure)
            typeClone = TypeStructureClassesMap.clone(other.typeStructure);
        return new ParameterTypeStructureImpl(other.name, typeClone);
    }
    kind = TypeStructureKind.Parameter;
    name;
    typeStructure;
    constructor(name, typeStructure) {
        super();
        this.name = name;
        this.typeStructure = typeStructure;
    }
    [WRITER_FUNCTION_KEY](writer) {
        writer.write(this.name);
        if (this.typeStructure) {
            writer.write(": ");
            this.typeStructure.writerFunction(writer);
        }
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        if (typeof this.typeStructure === "object")
            yield this.typeStructure;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Parameter, ParameterTypeStructureImpl);

/** `("..." | "keyof" | "typeof" | "readonly" | "unique")[]` (object type) */
class PrefixOperatorsTypeStructureImpl extends TypeStructuresBase {
    static clone(other) {
        return new PrefixOperatorsTypeStructureImpl(other.operators, TypeStructureClassesMap.clone(other.objectType));
    }
    kind = TypeStructureKind.PrefixOperators;
    operators;
    objectType;
    constructor(operators, objectType) {
        super();
        this.operators = operators.slice();
        this.objectType = objectType;
    }
    /** @internal */
    [WRITER_FUNCTION_KEY](writer) {
        if (this.operators.length) {
            writer.write(this.operators.map((op) => (op === "..." ? op : op + " ")).join(""));
        }
        this.objectType.writerFunction(writer);
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        if (typeof this.objectType === "object")
            yield this.objectType;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.PrefixOperators, PrefixOperatorsTypeStructureImpl);

class TypeStructuresWithTypeParameters extends TypeStructuresBase {
    static writeTypeParameter(typeParam, writer, constraintMode) {
        writer.write(typeParam.name);
        switch (constraintMode) {
            case "extends":
                TypeStructuresWithTypeParameters.#writeConstraintExtends(typeParam, writer);
                break;
            case "in":
                TypeStructuresWithTypeParameters.#writeConstraintIn(typeParam, writer);
                break;
        }
        // isConst, variance not supported yet... need examples to test against
    }
    static #writeConstraintExtends(typeParam, writer) {
        const constraint = typeParam.constraint;
        if (typeof constraint === "undefined")
            return;
        writer.write(" extends ");
        if (typeof constraint === "string") {
            writer.write(constraint);
        }
        else {
            constraint(writer);
        }
        const _default = typeParam.default;
        if (_default) {
            writer.write(" = ");
            if (typeof _default === "string") {
                writer.write(_default);
            }
            else {
                _default(writer);
            }
        }
    }
    static #writeConstraintIn(typeParam, writer) {
        const constraint = typeParam.constraint;
        if (typeof constraint === "undefined")
            return;
        writer.write(" in ");
        if (typeof constraint === "string") {
            writer.write(constraint);
        }
        else {
            constraint(writer);
        }
    }
}

// #region preamble
// #endregion preamble
var FunctionWriterStyle;
(function (FunctionWriterStyle) {
    FunctionWriterStyle["Arrow"] = "Arrow";
    FunctionWriterStyle["Method"] = "Method";
    FunctionWriterStyle["GetAccessor"] = "GetAccessor";
    FunctionWriterStyle["SetAccessor"] = "SetAccessor";
})(FunctionWriterStyle || (FunctionWriterStyle = {}));
/** ("new" | "get" | "set" | "") name<typeParameters>(parameters, ...restParameter) ("=\>" | ":" ) returnType */
class FunctionTypeStructureImpl extends TypeStructuresWithTypeParameters {
    static clone(other) {
        return new FunctionTypeStructureImpl({
            name: other.name,
            isConstructor: other.isConstructor,
            typeParameters: StructureClassesMap.cloneArrayWithKind(StructureKind.TypeParameter, other.typeParameters),
            parameters: other.parameters.map((param) => ParameterTypeStructureImpl.clone(param)),
            restParameter: other.restParameter
                ? ParameterTypeStructureImpl.clone(other.restParameter)
                : undefined,
            returnType: other.returnType
                ? TypeStructureClassesMap.clone(other.returnType)
                : undefined,
            writerStyle: other.writerStyle,
        });
    }
    kind = TypeStructureKind.Function;
    name;
    isConstructor;
    typeParameters;
    parameters;
    restParameter;
    returnType;
    writerStyle = FunctionWriterStyle.Arrow;
    constructor(context) {
        super();
        this.name = context.name ?? "";
        this.isConstructor = context.isConstructor ?? false;
        this.typeParameters = context.typeParameters?.slice() ?? [];
        this.parameters = context.parameters?.slice() ?? [];
        this.restParameter = context.restParameter;
        this.returnType = context.returnType;
        this.writerStyle = context.writerStyle ?? FunctionWriterStyle.Arrow;
    }
    /** @internal */
    [WRITER_FUNCTION_KEY](writer) {
        if (this.writerStyle === FunctionWriterStyle.GetAccessor) {
            writer.write("get ");
            if (this.name)
                writer.write(this.name);
        }
        else if (this.writerStyle === FunctionWriterStyle.SetAccessor) {
            writer.write("set ");
            if (this.name)
                writer.write(this.name);
        }
        else if (this.writerStyle === FunctionWriterStyle.Method) {
            if (this.name)
                writer.write(this.name);
        }
        else if (this.isConstructor)
            writer.write("new ");
        if (this.typeParameters.length) {
            FunctionTypeStructureImpl.pairedWrite(writer, "<", ">", false, false, () => {
                const lastChild = this.typeParameters[this.typeParameters.length - 1];
                for (const typeParam of this.typeParameters) {
                    TypeStructuresWithTypeParameters.writeTypeParameter(typeParam, writer, "extends");
                    if (typeParam !== lastChild) {
                        writer.write(", ");
                    }
                }
            });
        }
        FunctionTypeStructureImpl.pairedWrite(writer, "(", ")", false, false, () => {
            let lastType;
            if (this.restParameter)
                lastType = new PrefixOperatorsTypeStructureImpl(["..."], this.restParameter);
            else if (this.parameters.length > 0)
                lastType = this.parameters[this.parameters.length - 1];
            for (const type of this.parameters) {
                type.writerFunction(writer);
                if (type !== lastType)
                    writer.write(", ");
            }
            if (this.restParameter) {
                lastType.writerFunction(writer);
            }
        });
        if (this.returnType) {
            switch (this.writerStyle) {
                case FunctionWriterStyle.Arrow:
                    writer.write(" => ");
                    this.returnType.writerFunction(writer);
                    break;
                case FunctionWriterStyle.GetAccessor:
                case FunctionWriterStyle.Method:
                    writer.write(": ");
                    this.returnType.writerFunction(writer);
                    break;
            }
        }
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        yield* this.typeParameters.values();
        yield* this.parameters.values();
        if (this.restParameter)
            yield this.restParameter;
        if (typeof this.returnType === "object")
            yield this.returnType;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Function, FunctionTypeStructureImpl);

/** @example `Foo.bar.baz...` */
class QualifiedNameTypeStructureImpl extends TypeStructuresBase {
    static clone(other) {
        return new QualifiedNameTypeStructureImpl(other.childTypes.slice());
    }
    kind = TypeStructureKind.QualifiedName;
    childTypes;
    constructor(childTypes = []) {
        super();
        this.childTypes = childTypes;
    }
    /** @internal */
    [WRITER_FUNCTION_KEY](writer) {
        writer.write(this.childTypes.join("."));
    }
}
TypeStructureClassesMap.set(TypeStructureKind.QualifiedName, QualifiedNameTypeStructureImpl);

class TypePrinterSettings {
    indentChildren = false;
    newLinesAroundChildren = false;
    oneLinePerChild = false;
}
class TypeStructuresWithChildren extends TypeStructuresBase {
    /** For customizing printing of the child types. */
    printerSettings = new TypePrinterSettings();
    [WRITER_FUNCTION_KEY](writer) {
        this.objectType?.writerFunction(writer);
        TypeStructuresBase.pairedWrite(writer, this.startToken, this.endToken, this.printerSettings.newLinesAroundChildren, this.printerSettings.indentChildren, () => this.#writerFunctionInner(writer));
    }
    #writerFunctionInner(writer) {
        let { childTypes } = this;
        if (childTypes.length === 0)
            return;
        if (childTypes.length > this.maxChildCount)
            childTypes = childTypes.slice(0, this.maxChildCount);
        const lastIndex = childTypes.length - 1;
        for (let index = 0; index <= lastIndex; index++) {
            const child = childTypes[index];
            child.writerFunction(writer);
            if (index === lastIndex)
                break;
            if (this.printerSettings.oneLinePerChild) {
                writer.write(this.joinChildrenToken.trimEnd());
                writer.newLine();
            }
            else {
                writer.write(this.joinChildrenToken);
            }
        }
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        if (typeof this.objectType === "object" && this.objectType)
            yield this.objectType;
        for (const child of this.childTypes) {
            if (typeof child === "object")
                yield child;
        }
    }
}

/**
 * This resolves type parameters, as opposed to defining them.
 *
 * @example
 * `Pick<NumberStringType, "repeatForward">`
 *
 * @see `TypeParameterDeclarationImpl` for `Type<Foo extends object>`
 */
class TypeArgumentedTypeStructureImpl extends TypeStructuresWithChildren {
    static clone(other) {
        return new TypeArgumentedTypeStructureImpl(TypeStructureClassesMap.clone(other.objectType), TypeStructureClassesMap.cloneArray(other.childTypes));
    }
    kind = TypeStructureKind.TypeArgumented;
    objectType;
    childTypes;
    startToken = "<";
    joinChildrenToken = ", ";
    endToken = ">";
    maxChildCount = Infinity;
    constructor(objectType, childTypes = []) {
        super();
        this.objectType = objectType;
        this.childTypes = childTypes;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.TypeArgumented, TypeArgumentedTypeStructureImpl);

/** @example `import("ts-morph", { with: { "resolution-mode": "import" } }).StatementStructures` */
class ImportTypeStructureImpl extends TypeStructuresBase {
    // not using LiteralTypeStructureImpl.get() to avoid caching this
    static #nullIdentifier = new LiteralTypeStructureImpl("");
    #typeArguments;
    argument;
    kind = TypeStructureKind.Import;
    attributes;
    childTypes;
    constructor(argument, attributes, qualifier, typeArguments) {
        super();
        this.argument = argument;
        this.attributes = StructureClassesMap.cloneArrayWithKind(StructureKind.ImportAttribute, attributes);
        typeArguments = typeArguments.slice();
        this.#typeArguments = new TypeArgumentedTypeStructureImpl(qualifier ?? ImportTypeStructureImpl.#nullIdentifier, typeArguments);
        this.childTypes = typeArguments;
    }
    get qualifier() {
        if (this.#typeArguments.objectType === ImportTypeStructureImpl.#nullIdentifier)
            return null;
        return this.#typeArguments.objectType;
    }
    set qualifier(value) {
        this.#typeArguments.objectType =
            value ?? ImportTypeStructureImpl.#nullIdentifier;
    }
    /** @internal */
    [WRITER_FUNCTION_KEY](writer) {
        ImportTypeStructureImpl.pairedWrite(writer, "import(", ")", false, false, () => {
            this.argument.writerFunction(writer);
            if (this.attributes.length) {
                writer.write(", ");
                writer.inlineBlock(() => {
                    writer.write("with: ");
                    writer.inlineBlock(() => {
                        let isFirst = true;
                        for (const attr of this.attributes) {
                            if (isFirst === false) {
                                writer.write(",");
                            }
                            writer.quote(attr.name);
                            writer.write(": ");
                            writer.quote(attr.value);
                            isFirst = false;
                        }
                    });
                });
            }
        });
        if (this.qualifier) {
            writer.write(".");
            this.#typeArguments.writerFunction(writer);
        }
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        yield this.argument;
        yield* this.attributes;
        const qualifier = this.qualifier;
        if (qualifier)
            yield qualifier;
        yield* this.childTypes;
    }
    static clone(other) {
        let { qualifier } = other;
        if (qualifier?.kind === TypeStructureKind.Literal) {
            qualifier = LiteralTypeStructureImpl.clone(qualifier);
        }
        else if (qualifier?.kind === TypeStructureKind.QualifiedName) {
            qualifier = QualifiedNameTypeStructureImpl.clone(qualifier);
        }
        return new ImportTypeStructureImpl(other.argument, StructureClassesMap.cloneArrayWithKind(StructureKind.ImportAttribute, other.attributes), qualifier, TypeStructureClassesMap.cloneArray(other.childTypes));
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Import, ImportTypeStructureImpl);

/**
 * @example
 * `Foo["index"]`
 *
 * @see `ArrayTypeStructureImpl` for `boolean[]`
 * @see `MappedTypeStructureImpl` for `{ [key in keyof Foo]: boolean}`
 * @see `MemberedObjectTypeStructureImpl` for `{ [key: string]: boolean }`
 */
class IndexedAccessTypeStructureImpl extends TypeStructuresWithChildren {
    static clone(other) {
        return new IndexedAccessTypeStructureImpl(other.objectType, other.childTypes[0]);
    }
    kind = TypeStructureKind.IndexedAccess;
    objectType;
    childTypes;
    startToken = "[";
    joinChildrenToken = "";
    endToken = "]";
    maxChildCount = 1;
    constructor(objectType, indexType) {
        super();
        this.objectType = objectType;
        this.childTypes = [indexType];
    }
}
TypeStructureClassesMap.set(TypeStructureKind.IndexedAccess, IndexedAccessTypeStructureImpl);

// #endregion preamble
/** Wrappers for writer functions from external sources.  Leaf nodes. */
class WriterTypeStructureImpl extends TypeStructuresBase {
    static clone(other) {
        return new WriterTypeStructureImpl(other[WRITER_FUNCTION_KEY]);
    }
    kind = TypeStructureKind.Writer;
    constructor(writer) {
        super();
        this[WRITER_FUNCTION_KEY] = writer;
    }
    /** @internal */
    [WRITER_FUNCTION_KEY];
}
TypeStructureClassesMap.set(TypeStructureKind.Writer, WriterTypeStructureImpl);

// #endregion preamble
/**
 * This provides an API for converting between a type (`WriterFunction`) and a `TypeStructure`.
 *
 * For any class providing a type (return type, constraint, extends, etc.), you can have an instance of
 * `TypeAccessors` as a private class field, and provide getters and setters for type and typeStructure
 * referring to the private TypeAccessors.
 *
 * See `../decorators/TypedNode.ts` for an example.
 */
class TypeAccessors {
    static buildTypeAccessors(thisObj, fieldName, defaultValue) {
        const accessors = new TypeAccessors();
        Reflect.defineProperty(thisObj, fieldName, {
            configurable: false,
            enumerable: true,
            get: function () {
                return accessors.type;
            },
            set: function (value) {
                accessors.type = value ?? defaultValue;
            },
        });
        return accessors;
    }
    typeStructure = undefined;
    get type() {
        if (typeof this.typeStructure === "undefined")
            return undefined;
        if (this.typeStructure.kind === TypeStructureKind.Literal) {
            return this.typeStructure.stringValue;
        }
        return this.typeStructure.writerFunction;
    }
    set type(value) {
        if (typeof value === "undefined") {
            this.typeStructure = undefined;
            return;
        }
        if (typeof value === "string") {
            this.typeStructure = LiteralTypeStructureImpl.get(value);
            return;
        }
        const knownTypeStructure = TypeStructuresBase.getWriterStructureForCallback(value);
        if (knownTypeStructure instanceof TypeStructuresBase) {
            this.typeStructure = knownTypeStructure;
            return;
        }
        this.typeStructure = new WriterTypeStructureImpl(value);
        this.typeStructure[DEREGISTER_WRITER]();
    }
    /**
     * Create a clone of an existing type, if it belongs to a type structure.
     *
     * If the underlying type structure exists, this will register the clone's type structure
     * for later retrieval.
     * @param type - the type to clone.
     * @returns the cloned type, or the original type if the type is not cloneable.
     */
    static cloneType(type) {
        if (typeof type !== "function")
            return type;
        const typeStructure = TypeStructuresBase.getWriterStructureForCallback(type);
        if (typeStructure instanceof TypeStructuresBase) {
            if (typeStructure.kind === TypeStructureKind.Literal)
                return typeStructure.stringValue;
            const value = TypeStructureClassesMap.clone(typeStructure);
            return value.writerFunction;
        }
        return type;
    }
}

//#region preamble
function NamedNodeStructureMixin(baseClass, context) {
    class NamedNodeStructureMixin extends baseClass {
        name = "";
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            target.name = source.name;
        }
        toJSON() {
            const rv = super.toJSON();
            rv.name = this.name;
            return rv;
        }
    }
    return NamedNodeStructureMixin;
}

/** This does not extend from WriterStructuresBase because we don't need writer functions on subclasses. */
class StandardStructureBase {
    /** @internal */
    static [COPY_FIELDS](source, target) {
    }
    /** @internal */
    static [REPLACE_WRITER_WITH_STRING](value) {
        if (typeof value === "function") {
            const writer = new CodeBlockWriter();
            value(writer);
            return writer.toString();
        }
        return value;
    }
    toJSON() {
        return {};
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() { }
}

//#region preamble
function StructureMixin(baseClass, context) {
    class StructureMixin extends baseClass {
        /** Leading comments or whitespace. */
        leadingTrivia = [];
        /** Trailing comments or whitespace. */
        trailingTrivia = [];
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            if (Array.isArray(source.leadingTrivia)) {
                target.leadingTrivia.push(...source.leadingTrivia);
            }
            else if (source.leadingTrivia !== undefined) {
                target.leadingTrivia.push(source.leadingTrivia);
            }
            if (Array.isArray(source.trailingTrivia)) {
                target.trailingTrivia.push(...source.trailingTrivia);
            }
            else if (source.trailingTrivia !== undefined) {
                target.trailingTrivia.push(source.trailingTrivia);
            }
        }
        toJSON() {
            const rv = super.toJSON();
            rv.leadingTrivia = this.leadingTrivia.map((value) => {
                return StandardStructureBase[REPLACE_WRITER_WITH_STRING](value);
            });
            rv.trailingTrivia = this.trailingTrivia.map((value) => {
                return StandardStructureBase[REPLACE_WRITER_WITH_STRING](value);
            });
            return rv;
        }
    }
    return StructureMixin;
}

//#region preamble
//#endregion preamble
const TypeParameterDeclarationStructureBase = MultiMixinBuilder([NamedNodeStructureMixin, StructureMixin], StandardStructureBase);
class TypeParameterDeclarationImpl extends TypeParameterDeclarationStructureBase {
    kind = StructureKind.TypeParameter;
    #constraintAccessors;
    #defaultAccessors;
    // overridden in constructor
    constraint = undefined;
    // overridden in constructor
    default = undefined;
    isConst = false;
    variance = undefined;
    constructor(name) {
        super();
        // constraint is getting lost in ts-morph clone operations
        this.#constraintAccessors = TypeAccessors.buildTypeAccessors(this, "constraint");
        // default is getting lost in ts-morph clone operations
        this.#defaultAccessors = TypeAccessors.buildTypeAccessors(this, "default");
        this.name = name;
    }
    get constraintStructure() {
        return this.#constraintAccessors.typeStructure;
    }
    set constraintStructure(value) {
        this.#constraintAccessors.typeStructure = value;
    }
    get defaultStructure() {
        return this.#defaultAccessors.typeStructure;
    }
    set defaultStructure(value) {
        this.#defaultAccessors.typeStructure = value;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        const { constraintStructure } = source;
        if (constraintStructure) {
            target.constraintStructure =
                TypeStructureClassesMap.clone(constraintStructure);
        }
        else if (source.constraint) {
            target.constraint = source.constraint;
        }
        const { defaultStructure } = source;
        if (defaultStructure) {
            target.defaultStructure = TypeStructureClassesMap.clone(defaultStructure);
        }
        else if (source.default) {
            target.default = source.default;
        }
        target.isConst = source.isConst ?? false;
        if (source.variance) {
            target.variance = source.variance;
        }
    }
    /**
     * Create a `TypeParameterDeclarationImpl` from a `TypeParameterDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new TypeParameterDeclarationImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        if (typeof this.constraintStructure === "object")
            yield this.constraintStructure;
        if (typeof this.defaultStructure === "object")
            yield this.defaultStructure;
    }
    toJSON() {
        const rv = super.toJSON();
        if (this.constraint) {
            rv.constraint = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.constraint);
        }
        else {
            rv.constraint = undefined;
        }
        if (this.default) {
            rv.default = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.default);
        }
        else {
            rv.default = undefined;
        }
        rv.isConst = this.isConst;
        rv.kind = this.kind;
        if (this.variance) {
            rv.variance = this.variance;
        }
        else {
            rv.variance = undefined;
        }
        return rv;
    }
}
StructureClassesMap.set(StructureKind.TypeParameter, TypeParameterDeclarationImpl);

// #endregion preamble
/** @example infer \<type\> (extends \<type\>)? */
class InferTypeStructureImpl extends TypeStructuresWithTypeParameters {
    kind = TypeStructureKind.Infer;
    typeParameter;
    constructor(typeParameter) {
        super();
        this.typeParameter = typeParameter;
    }
    /** @internal */
    [WRITER_FUNCTION_KEY](writer) {
        writer.write("infer ");
        TypeStructuresWithTypeParameters.writeTypeParameter(this.typeParameter, writer, "extends");
    }
    static clone(other) {
        return new InferTypeStructureImpl(TypeParameterDeclarationImpl.clone(other.typeParameter));
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        yield this.typeParameter;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Infer, InferTypeStructureImpl);

/** @example `Foo & Bar & ...` */
class IntersectionTypeStructureImpl extends TypeStructuresWithChildren {
    static clone(other) {
        return new IntersectionTypeStructureImpl(TypeStructureClassesMap.cloneArray(other.childTypes));
    }
    kind = TypeStructureKind.Intersection;
    objectType = null;
    childTypes;
    startToken = "";
    joinChildrenToken = " & ";
    endToken = "";
    maxChildCount = Infinity;
    constructor(childTypes = []) {
        super();
        this.childTypes = childTypes;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Intersection, IntersectionTypeStructureImpl);

// #endregion preamble
/**
 * @example `{ readonly [key in keyof Foo]: boolean }`
 *
 * @see `IndexedAccessTypedStructureImpl` for `Foo["index"]`
 * @see `ObjectLiteralTypedStructureImpl` for `{ [key: string]: boolean }`
 */
class MappedTypeStructureImpl extends TypeStructuresWithTypeParameters {
    kind = TypeStructureKind.Mapped;
    readonlyToken;
    parameter;
    asName = undefined;
    questionToken;
    type;
    constructor(parameter) {
        super();
        this.parameter = parameter;
    }
    /** @internal */
    [WRITER_FUNCTION_KEY](writer) {
        writer.block(() => {
            if (this.readonlyToken) {
                writer.write(this.readonlyToken + " ");
            }
            writer.write("[");
            TypeStructuresWithTypeParameters.writeTypeParameter(this.parameter, writer, "in");
            if (this.asName) {
                writer.write(" as ");
                this.asName.writerFunction(writer);
            }
            writer.write("]");
            if (this.questionToken) {
                writer.write(this.questionToken);
            }
            if (this.type) {
                writer.write(": ");
                this.type.writerFunction(writer);
            }
            writer.write(";");
        });
    }
    static clone(other) {
        const clone = new MappedTypeStructureImpl(TypeParameterDeclarationImpl.clone(other.parameter));
        if (other.asName) {
            clone.asName = TypeStructureClassesMap.clone(other.asName);
        }
        if (other.type) {
            clone.type = TypeStructureClassesMap.clone(other.type);
        }
        clone.readonlyToken = other.readonlyToken;
        clone.questionToken = other.questionToken;
        return clone;
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        yield this.parameter;
        if (typeof this.asName === "object")
            yield this.asName;
        if (typeof this.type === "object")
            yield this.type;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Mapped, MappedTypeStructureImpl);

/**
 * Properties, methods, getters, setters, and index signatures.  Very much like interfaces.  Usually in type aliases.
 * @example
 * ```typescript
 * {
 *    (callSignatureArgument) => string;
 *    new (constructSignatureArgument) => ClassName;
 *    get getterName(): symbol;
 *    [indexSignatureKey: string]: boolean;
 *    property: number;
 *    method(): void;
 *    set setterName(value: symbol);
 * }
 * ```
 *
 * @see `MappedTypeStructureImpl` for `{ readonly [key in keyof Foo]: boolean }`
 */
class MemberedObjectTypeStructureImpl extends TypeStructuresBase {
    static clone(other) {
        const membered = new MemberedObjectTypeStructureImpl();
        membered.callSignatures.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.CallSignature, other.callSignatures));
        membered.constructSignatures.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.ConstructSignature, other.constructSignatures));
        membered.getAccessors.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.GetAccessor, other.getAccessors));
        membered.indexSignatures.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.IndexSignature, other.indexSignatures));
        membered.properties.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.PropertySignature, other.properties));
        membered.methods.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.MethodSignature, other.methods));
        membered.setAccessors.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.SetAccessor, other.setAccessors));
        return membered;
    }
    kind = TypeStructureKind.MemberedObject;
    callSignatures = [];
    constructSignatures = [];
    getAccessors = [];
    indexSignatures = [];
    methods = [];
    properties = [];
    setAccessors = [];
    [WRITER_FUNCTION_KEY](writer) {
        Writers.objectType(this)(writer);
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        yield* this.callSignatures.values();
        yield* this.constructSignatures.values();
        yield* this.getAccessors.values();
        yield* this.indexSignatures.values();
        yield* this.methods.values();
        yield* this.properties.values();
        yield* this.setAccessors.values();
    }
}
TypeStructureClassesMap.set(TypeStructureKind.MemberedObject, MemberedObjectTypeStructureImpl);

/** @example `[a: number]` */
class NamedTupleMemberTypeStructureImpl extends TypeStructuresBase {
    static clone(other) {
        const namedTuple = new NamedTupleMemberTypeStructureImpl(other.name, TypeStructureClassesMap.clone(other.objectType));
        StructureClassesMap.cloneArrayWithKind(StructureKind.JSDoc, other.docs);
        namedTuple.hasDotDotDotToken = other.hasDotDotDotToken;
        namedTuple.hasQuestionToken = other.hasQuestionToken;
        return namedTuple;
    }
    kind = TypeStructureKind.NamedTupleMember;
    docs = [];
    hasDotDotDotToken = false;
    name;
    hasQuestionToken = false;
    objectType;
    constructor(name, objectType) {
        super();
        this.name = name;
        this.objectType = objectType;
    }
    /** @internal */
    [WRITER_FUNCTION_KEY](writer) {
        for (const doc of this.docs) {
            printStructure(doc, {
                indentNumberOfSpaces: writer.getIndentationLevel() * 2,
            });
        }
        writer.conditionalWrite(this.hasDotDotDotToken, "...");
        writer.write(this.name);
        writer.conditionalWrite(this.hasQuestionToken, "?");
        writer.write(": ");
        this.objectType.writerFunction(writer);
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        yield this.objectType;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.NamedTupleMember, NamedTupleMemberTypeStructureImpl);

// #endregion preamble
/**
 * Numbers (boolean, number, string, void, etc.), without quotes, brackets, or
 * anything else around them.  Leaf nodes.
 */
class NumberTypeStructureImpl extends TypeStructuresBase {
    static #cache = new Map();
    /**
     * Gets a singleton `NumberTypeStructureImpl` for the given name.
     */
    static get(name) {
        if (!this.#cache.has(name)) {
            this.#cache.set(name, new NumberTypeStructureImpl(name));
        }
        return this.#cache.get(name);
    }
    static clone(other) {
        return NumberTypeStructureImpl.get(other.numberValue);
    }
    kind = TypeStructureKind.Number;
    numberValue;
    constructor(value) {
        super();
        this.numberValue = value;
        Reflect.defineProperty(this, "numberValue", {
            writable: false,
            configurable: false,
        });
    }
    /** @internal */
    [WRITER_FUNCTION_KEY](writer) {
        writer.write(this.numberValue.toString());
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Number, NumberTypeStructureImpl);

/** @example `[boolean?]` */
class OptionalTypeStructureImpl extends TypeStructuresBase {
    static clone(other) {
        return new OptionalTypeStructureImpl(TypeStructureClassesMap.clone(other.objectType));
    }
    kind = TypeStructureKind.Optional;
    objectType;
    constructor(objectType) {
        super();
        this.objectType = objectType;
    }
    [WRITER_FUNCTION_KEY](writer) {
        this.objectType.writerFunction(writer);
        writer.write("?");
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        yield this.objectType;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Optional, OptionalTypeStructureImpl);

/** Wrap the child type in parentheses. */
class ParenthesesTypeStructureImpl extends TypeStructuresWithChildren {
    static clone(other) {
        return new ParenthesesTypeStructureImpl(other.childTypes[0]);
    }
    kind = TypeStructureKind.Parentheses;
    objectType = null;
    childTypes;
    startToken = "(";
    joinChildrenToken = "";
    endToken = ")";
    maxChildCount = 1;
    constructor(childType) {
        super();
        this.childTypes = [childType];
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Parentheses, ParenthesesTypeStructureImpl);

// #endregion preamble
/** Strings, encased in double quotes.  Leaf nodes. */
class StringTypeStructureImpl extends TypeStructuresBase {
    static #cache = new Map();
    /**
     * Gets a singleton `StringTypeStructureImpl` for the given name.
     */
    static get(name) {
        if (!this.#cache.has(name)) {
            this.#cache.set(name, new StringTypeStructureImpl(name));
        }
        return this.#cache.get(name);
    }
    static clone(other) {
        return StringTypeStructureImpl.get(other.stringValue);
    }
    kind = TypeStructureKind.String;
    stringValue;
    constructor(literal) {
        super();
        this.stringValue = literal;
        Reflect.defineProperty(this, "stringValue", {
            writable: false,
            configurable: false,
        });
    }
    [WRITER_FUNCTION_KEY](writer) {
        writer.quote(this.stringValue);
    }
}
TypeStructureClassesMap.set(TypeStructureKind.String, StringTypeStructureImpl);

/** @example `one${"A" | "B"}two${"C" | "D"}three` */
class TemplateLiteralTypeStructureImpl extends TypeStructuresBase {
    static clone(other) {
        const spans = other.spans.map((span) => [
            TypeStructureClassesMap.clone(span[0]),
            span[1],
        ]);
        return new TemplateLiteralTypeStructureImpl(other.head, spans);
    }
    kind = TypeStructureKind.TemplateLiteral;
    head;
    spans;
    constructor(head, spans) {
        super();
        this.head = head;
        this.spans = spans;
    }
    [WRITER_FUNCTION_KEY](writer) {
        TypeStructuresBase.pairedWrite(writer, "`", "`", false, false, () => {
            writer.write(this.head);
            this.spans.forEach((span) => {
                TypeStructuresBase.pairedWrite(writer, "${", "}", false, false, () => span[0].writerFunction(writer));
                writer.write(span[1]);
            });
        });
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        for (const span of this.spans) {
            const type = span[0];
            if (typeof type === "object")
                yield type;
        }
    }
}
TypeStructureClassesMap.set(TypeStructureKind.TemplateLiteral, TemplateLiteralTypeStructureImpl);

/**
 * @example
 * `[number, boolean]`
 *
 * @see `ArrayTypeStructureImpl` for `boolean[]`
 * @see `IndexedAccessTypeStructureImpl` for `Foo["index"]`
 * @see `NamedTupleMemberTypeStructureImpl` for `[foo: boolean]`
 */
class TupleTypeStructureImpl extends TypeStructuresWithChildren {
    static clone(other) {
        return new TupleTypeStructureImpl(TypeStructureClassesMap.cloneArray(other.childTypes));
    }
    kind = TypeStructureKind.Tuple;
    objectType = null;
    childTypes;
    startToken = "[";
    joinChildrenToken = ", ";
    endToken = "]";
    maxChildCount = Infinity;
    constructor(childTypes = []) {
        super();
        this.childTypes = childTypes;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Tuple, TupleTypeStructureImpl);

/** @example assert condition is true */
class TypePredicateTypeStructureImpl extends TypeStructuresBase {
    kind = TypeStructureKind.TypePredicate;
    hasAssertsKeyword;
    parameterName;
    isType;
    constructor(hasAssertsKeyword, parameterName, isType) {
        super();
        this.hasAssertsKeyword = hasAssertsKeyword;
        this.parameterName = parameterName;
        this.isType = isType ?? null;
    }
    [WRITER_FUNCTION_KEY](writer) {
        if (this.hasAssertsKeyword) {
            writer.write("asserts ");
        }
        this.parameterName.writerFunction(writer);
        if (this.isType) {
            writer.write(" is ");
            this.isType.writerFunction(writer);
        }
    }
    static clone(other) {
        let isType;
        if (other.isType) {
            isType = TypeStructureClassesMap.clone(other.isType);
        }
        return new TypePredicateTypeStructureImpl(other.hasAssertsKeyword, other.parameterName, isType);
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        if (this.isType)
            yield this.isType;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.TypePredicate, TypePredicateTypeStructureImpl);

/** @example `Foo | Bar | ...` */
class UnionTypeStructureImpl extends TypeStructuresWithChildren {
    static clone(other) {
        return new UnionTypeStructureImpl(TypeStructureClassesMap.cloneArray(other.childTypes));
    }
    kind = TypeStructureKind.Union;
    objectType = null;
    childTypes;
    startToken = "";
    joinChildrenToken = " | ";
    endToken = "";
    maxChildCount = Infinity;
    constructor(childTypes = []) {
        super();
        this.childTypes = childTypes;
    }
}
TypeStructureClassesMap.set(TypeStructureKind.Union, UnionTypeStructureImpl);

const LiteralKeywords = new Map([
    [SyntaxKind.AnyKeyword, "any"],
    [SyntaxKind.BigIntKeyword, "bigint"],
    [SyntaxKind.BooleanKeyword, "boolean"],
    [SyntaxKind.FalseKeyword, "false"],
    /*
    [SyntaxKind.JSDocAllType, "*"],
    [SyntaxKind.JSDocUnknownType, "?"],
    */
    [SyntaxKind.NeverKeyword, "never"],
    [SyntaxKind.NullKeyword, "null"],
    [SyntaxKind.NumberKeyword, "number"],
    [SyntaxKind.ObjectKeyword, "object"],
    [SyntaxKind.StringKeyword, "string"],
    [SyntaxKind.SymbolKeyword, "symbol"],
    [SyntaxKind.ThisKeyword, "this"],
    [SyntaxKind.TrueKeyword, "true"],
    [SyntaxKind.UndefinedKeyword, "undefined"],
    [SyntaxKind.UnknownKeyword, "unknown"],
    [SyntaxKind.VoidKeyword, "void"],
]);
function convertTypeNode(typeNode, consoleTrap, subStructureResolver) {
    /* A note about JSDocType nodes.
  
    For completeness, sure, we should have type structures for them.  But for all practical
    purposes they are _unreachable_.  ts-morph provides access to `JSDocType` nodes
    only via `JSDocTypeTag::getTypeExpression().getTypeNode()`.  The `JSDocTypeTag` extends
    `JSDocTag`, which we do have a built-in structure for from ts-morph... lacking any type information.
  
    This function is about converting type nodes.  In this case, we just don't have one.
    */
    if (Node.isLiteralTypeNode(typeNode)) {
        typeNode = typeNode.getFirstChildOrThrow();
    }
    const typeSyntaxKind = typeNode.getKind();
    // Sometimes we get keywords such as BooleanKeyword or UnknownKeyword.  The nodes returning these
    // are not TypeNode objects, but we deal with them as such anyway.
    switch (typeSyntaxKind) {
        case SyntaxKind.AnyKeyword:
            return LiteralTypeStructureImpl.get("any");
        case SyntaxKind.ArrayType: {
            const childStructure = convertTypeNode(typeNode.getElementTypeNode(), consoleTrap, subStructureResolver);
            if (!childStructure)
                return null;
            return new ArrayTypeStructureImpl(childStructure);
        }
        case SyntaxKind.BigIntKeyword:
            return LiteralTypeStructureImpl.get("bigint");
        case SyntaxKind.BooleanKeyword:
            return LiteralTypeStructureImpl.get("boolean");
        case SyntaxKind.ConditionalType:
            return convertConditionalTypeNode(typeNode, consoleTrap, subStructureResolver);
        case SyntaxKind.ConstructorType:
            return convertFunctionTypeNode(typeNode, consoleTrap, subStructureResolver);
        case SyntaxKind.ExpressionWithTypeArguments: {
            // class extends expressionWithTypeArguments
            const expressionNode = typeNode;
            const objectType = LiteralTypeStructureImpl.get(expressionNode.getExpression().getText());
            const childTypeNodes = expressionNode.getTypeArguments();
            if (childTypeNodes.length === 0)
                return objectType;
            const parentStructure = new TypeArgumentedTypeStructureImpl(objectType);
            return convertAndAppendChildTypes(childTypeNodes, parentStructure, consoleTrap, subStructureResolver);
        }
        case SyntaxKind.FalseKeyword:
            return LiteralTypeStructureImpl.get("false");
        case SyntaxKind.FunctionType:
            return convertFunctionTypeNode(typeNode, consoleTrap, subStructureResolver);
        case SyntaxKind.ImportType:
            return convertImportTypeNode(typeNode, consoleTrap, subStructureResolver);
        case SyntaxKind.IndexedAccessType: {
            const indexedAccessNode = typeNode;
            const objectType = convertTypeNode(indexedAccessNode.getObjectTypeNode(), consoleTrap, subStructureResolver);
            if (!objectType)
                return null;
            const indexType = convertTypeNode(indexedAccessNode.getIndexTypeNode(), consoleTrap, subStructureResolver);
            if (!indexType)
                return null;
            return new IndexedAccessTypeStructureImpl(objectType, indexType);
        }
        case SyntaxKind.InferType: {
            const declaration = typeNode.getTypeParameter();
            const subStructure = convertTypeParameterNode(declaration, subStructureResolver);
            if (!subStructure)
                return null;
            return new InferTypeStructureImpl(subStructure);
        }
        case SyntaxKind.IntersectionType: {
            const parentStructure = new IntersectionTypeStructureImpl();
            return convertAndAppendChildTypes(typeNode.getTypeNodes(), parentStructure, consoleTrap, subStructureResolver);
        }
        /*
        case SyntaxKind.JSDocAllType:
          return LiteralTypeStructureImpl.get("*");
        case SyntaxKind.JSDocUnknownType:
          return LiteralTypeStructureImpl.get("?");
        */
        case SyntaxKind.MappedType:
            return convertMappedTypeNode(typeNode, consoleTrap, subStructureResolver);
        case SyntaxKind.NamedTupleMember:
            return convertNamedTupleMemberNode(typeNode, consoleTrap, subStructureResolver);
        case SyntaxKind.NeverKeyword:
            return LiteralTypeStructureImpl.get("never");
        case SyntaxKind.NumberKeyword:
            return LiteralTypeStructureImpl.get("number");
        case SyntaxKind.NumericLiteral:
            return NumberTypeStructureImpl.get(typeNode.getLiteralValue());
        case SyntaxKind.NullKeyword:
            return LiteralTypeStructureImpl.get("null");
        case SyntaxKind.ObjectKeyword:
            return LiteralTypeStructureImpl.get("object");
        case SyntaxKind.OptionalType: {
            const childTypeNode = convertTypeNode(typeNode.getTypeNode(), consoleTrap, subStructureResolver);
            if (!childTypeNode)
                return null;
            return new OptionalTypeStructureImpl(childTypeNode);
        }
        case SyntaxKind.ParenthesizedType: {
            const childStructure = convertTypeNode(typeNode.getTypeNode(), consoleTrap, subStructureResolver);
            if (!childStructure)
                return null;
            return new ParenthesesTypeStructureImpl(childStructure);
        }
        case SyntaxKind.StringKeyword:
            return LiteralTypeStructureImpl.get("string");
        case SyntaxKind.StringLiteral:
            return StringTypeStructureImpl.get(typeNode.getLiteralText());
        case SyntaxKind.SymbolKeyword:
            return LiteralTypeStructureImpl.get("symbol");
        case SyntaxKind.RestType: {
            const structure = convertTypeNode(typeNode.getLastChildOrThrow(), consoleTrap, subStructureResolver);
            if (!structure)
                return null;
            return prependPrefixOperator("...", structure);
        }
        case SyntaxKind.TemplateLiteralType:
            return convertTemplateLiteralTypeNode(typeNode, consoleTrap, subStructureResolver);
        case SyntaxKind.ThisType:
            return LiteralTypeStructureImpl.get("this");
        case SyntaxKind.TrueKeyword:
            return LiteralTypeStructureImpl.get("true");
        case SyntaxKind.TupleType: {
            const parentStructure = new TupleTypeStructureImpl();
            return convertAndAppendChildTypes(typeNode.getElements(), parentStructure, consoleTrap, subStructureResolver);
        }
        case SyntaxKind.TypeLiteral:
            return convertTypeElementMemberedNode(typeNode, consoleTrap, subStructureResolver);
        case SyntaxKind.TypeOperator:
            return convertTypeOperatorNode(typeNode, consoleTrap, subStructureResolver);
        case SyntaxKind.TypePredicate: {
            const predicateNode = typeNode;
            const parameterNode = predicateNode.getParameterNameNode();
            let parameterName;
            if (Node.isThisTypeNode(parameterNode)) {
                parameterName = LiteralTypeStructureImpl.get("this");
            }
            else {
                parameterName = LiteralTypeStructureImpl.get(parameterNode.getText());
            }
            const isType_node = predicateNode.getTypeNode();
            let isType_TypeStructure = null;
            if (isType_node) {
                isType_TypeStructure = convertTypeNode(isType_node, consoleTrap, subStructureResolver);
            }
            return new TypePredicateTypeStructureImpl(predicateNode.hasAssertsModifier(), parameterName, isType_TypeStructure);
        }
        case SyntaxKind.TypeQuery: {
            const structureMaybeString = composeQualifiedName(typeNode.getExprName());
            const structure = typeof structureMaybeString === "string"
                ? LiteralTypeStructureImpl.get(structureMaybeString)
                : structureMaybeString;
            return prependPrefixOperator("typeof", structure);
        }
        case SyntaxKind.TypeReference: {
            // identifiers, type-argumented type nodes
            const refNode = typeNode;
            const objectTypeMaybeString = composeQualifiedName(refNode.getTypeName());
            const objectType = typeof objectTypeMaybeString === "string"
                ? LiteralTypeStructureImpl.get(objectTypeMaybeString)
                : objectTypeMaybeString;
            const childTypeNodes = refNode.getTypeArguments();
            if (childTypeNodes.length === 0) {
                return objectType;
            }
            const parentStructure = new TypeArgumentedTypeStructureImpl(objectType);
            return convertAndAppendChildTypes(childTypeNodes, parentStructure, consoleTrap, subStructureResolver);
        }
        case SyntaxKind.UndefinedKeyword:
            return LiteralTypeStructureImpl.get("undefined");
        case SyntaxKind.UnionType: {
            const parentStructure = new UnionTypeStructureImpl();
            return convertAndAppendChildTypes(typeNode.getTypeNodes(), parentStructure, consoleTrap, subStructureResolver);
        }
        case SyntaxKind.UnknownKeyword:
            return LiteralTypeStructureImpl.get("unknown");
        case SyntaxKind.VoidKeyword:
            return LiteralTypeStructureImpl.get("void");
        // unsupported types mentioned earlier
        case SyntaxKind.JSDocAllType:
        case SyntaxKind.JSDocFunctionType:
        case SyntaxKind.JSDocNamepathType:
        case SyntaxKind.JSDocNonNullableType:
        case SyntaxKind.JSDocNullableType:
        case SyntaxKind.JSDocOptionalType:
        case SyntaxKind.JSDocSignature:
        case SyntaxKind.JSDocTypeExpression:
        case SyntaxKind.JSDocTypeLiteral:
        case SyntaxKind.JSDocUnknownType:
        case SyntaxKind.JSDocVariadicType:
        // fall through
        default:
            reportConversionFailure("unsupported type node", typeNode, typeNode, consoleTrap);
            return null;
    }
}
function convertConditionalTypeNode(condition, consoleTrap, subStructureResolver) {
    const checkType = convertTypeNode(condition.getCheckType(), consoleTrap, subStructureResolver);
    if (!checkType)
        return null;
    const extendsType = convertTypeNode(condition.getExtendsType(), consoleTrap, subStructureResolver);
    if (!extendsType)
        return null;
    const trueType = convertTypeNode(condition.getTrueType(), consoleTrap, subStructureResolver);
    if (!trueType)
        return null;
    const falseType = convertTypeNode(condition.getFalseType(), consoleTrap, subStructureResolver);
    if (!falseType)
        return null;
    return new ConditionalTypeStructureImpl({
        checkType,
        extendsType,
        trueType,
        falseType,
    });
}
function convertFunctionTypeNode(typeNode, consoleTrap, subStructureResolver) {
    let typeParameterNodes;
    try {
        // https://github.com/dsherret/ts-morph/issues/1434
        typeParameterNodes = typeNode.getTypeParameters();
    }
    catch {
        typeParameterNodes = typeNode.getChildrenOfKind(SyntaxKind.TypeParameter);
    }
    const typeParameterStructures = [];
    for (const declaration of typeParameterNodes.values()) {
        const subStructure = convertTypeParameterNode(declaration, subStructureResolver);
        if (!subStructure)
            return null;
        typeParameterStructures.push(subStructure);
    }
    let restParameter = undefined;
    const parameterNodes = typeNode
        .getParameters()
        .slice();
    if (parameterNodes.length) {
        const lastParameter = parameterNodes[parameterNodes.length - 1];
        if (lastParameter.isRestParameter()) {
            parameterNodes.pop();
            restParameter = convertParameterNodeTypeNode(lastParameter, consoleTrap, subStructureResolver);
        }
    }
    const parameterStructures = parameterNodes.map((parameterNode) => convertParameterNodeTypeNode(parameterNode, consoleTrap, subStructureResolver));
    const returnTypeNode = typeNode.getReturnTypeNode();
    let returnTypeStructure = undefined;
    if (returnTypeNode) {
        returnTypeStructure =
            convertTypeNode(returnTypeNode, consoleTrap, subStructureResolver) ??
                undefined;
    }
    const functionContext = {
        name: undefined,
        isConstructor: typeNode.getKind() === SyntaxKind.ConstructorType,
        typeParameters: typeParameterStructures,
        parameters: parameterStructures,
        restParameter,
        returnType: returnTypeStructure,
        writerStyle: FunctionWriterStyle.Arrow,
    };
    return new FunctionTypeStructureImpl(functionContext);
}
function convertTypeParameterNode(declaration, subStructureResolver) {
    const subStructure = subStructureResolver(declaration);
    if (subStructure.kind !== StructureKind.TypeParameter)
        return null;
    return subStructure;
}
function convertParameterNodeTypeNode(node, consoleTrap, subStructureResolver) {
    const paramTypeNode = node.getTypeNode();
    let paramTypeStructure = null;
    if (paramTypeNode) {
        paramTypeStructure = convertTypeNode(paramTypeNode, consoleTrap, subStructureResolver);
    }
    return new ParameterTypeStructureImpl(node.getName(), paramTypeStructure ?? undefined);
}
function composeQualifiedName(entity) {
    if (Node.isQualifiedName(entity)) {
        const leftStructure = composeQualifiedName(entity.getLeft());
        const rightTypeAsString = entity.getRight().getText();
        if (leftStructure instanceof QualifiedNameTypeStructureImpl) {
            leftStructure.childTypes.push(rightTypeAsString);
            return leftStructure;
        }
        return new QualifiedNameTypeStructureImpl([
            leftStructure,
            rightTypeAsString,
        ]);
    }
    return entity.getText();
}
function convertMappedTypeNode(mappedTypeNode, consoleTrap, subStructureResolver) {
    let parameterStructure;
    {
        const typeParameterNode = mappedTypeNode.getTypeParameter();
        const structure = convertTypeParameterNode(typeParameterNode, subStructureResolver);
        if (!structure) {
            return reportConversionFailure("unsupported type parameter node", typeParameterNode, mappedTypeNode, consoleTrap);
        }
        parameterStructure = structure;
    }
    const mappedStructure = new MappedTypeStructureImpl(parameterStructure);
    {
        let nameStructure = undefined;
        const nameTypeNode = mappedTypeNode.getNameTypeNode();
        if (nameTypeNode) {
            nameStructure =
                convertTypeNode(nameTypeNode, consoleTrap, subStructureResolver) ??
                    undefined;
        }
        if (nameStructure)
            mappedStructure.asName = nameStructure;
    }
    {
        let typeStructure = undefined;
        const typeNode = mappedTypeNode.getTypeNode();
        if (typeNode) {
            typeStructure =
                convertTypeNode(typeNode, consoleTrap, subStructureResolver) ??
                    undefined;
        }
        if (typeStructure)
            mappedStructure.type = typeStructure;
    }
    switch (mappedTypeNode.getReadonlyToken()?.getKind()) {
        case SyntaxKind.ReadonlyKeyword:
            mappedStructure.readonlyToken = "readonly";
            break;
        case SyntaxKind.PlusToken:
            mappedStructure.readonlyToken = "+readonly";
            break;
        case SyntaxKind.MinusToken:
            mappedStructure.readonlyToken = "-readonly";
            break;
    }
    switch (mappedTypeNode.getQuestionToken()?.getKind()) {
        case SyntaxKind.QuestionToken:
            mappedStructure.questionToken = "?";
            break;
        case SyntaxKind.PlusToken:
            mappedStructure.questionToken = "+?";
            break;
        case SyntaxKind.MinusToken:
            mappedStructure.questionToken = "-?";
            break;
    }
    return mappedStructure;
}
function convertTemplateLiteralTypeNode(templateNode, consoleTrap, subStructureResolver) {
    const headText = templateNode.getHead().getLiteralText();
    const spans = [];
    for (const childTypeNode of templateNode.getTemplateSpans()) {
        if (childTypeNode.getKind() !== SyntaxKind.TemplateLiteralTypeSpan ||
            childTypeNode.getChildCount() !== 2) {
            return reportConversionFailure("unsupported template span", childTypeNode, childTypeNode, consoleTrap);
        }
        const [grandchildTypeNode, middleOrTailNode] = childTypeNode.getChildren();
        if (!Node.isLiteralLike(middleOrTailNode)) {
            return reportConversionFailure("unsupported template middle or tail literal node", middleOrTailNode, childTypeNode, consoleTrap);
        }
        let grandchildStructure;
        if (Node.isTypeNode(grandchildTypeNode)) {
            grandchildStructure = convertTypeNode(grandchildTypeNode, consoleTrap, subStructureResolver);
        }
        else {
            const kind = grandchildTypeNode.getKind();
            const keyword = LiteralKeywords.get(kind);
            if (keyword) {
                grandchildStructure = LiteralTypeStructureImpl.get(keyword);
            }
            else {
                return reportConversionFailure("unsupported template middle or tail type node", grandchildTypeNode, childTypeNode, consoleTrap);
            }
        }
        if (!grandchildStructure)
            return null;
        const literalText = middleOrTailNode.getLiteralText();
        spans.push([grandchildStructure, literalText]);
    }
    return new TemplateLiteralTypeStructureImpl(headText, spans);
}
function convertTypeElementMemberedNode(memberedTypeNode, consoleTrap, subStructureResolver) {
    const structure = new MemberedObjectTypeStructureImpl();
    const members = memberedTypeNode.getMembers();
    for (const member of members) {
        const childStructure = subStructureResolver(member);
        if (!childStructure.kind) {
            return reportConversionFailure("unknown member kind", member, memberedTypeNode, consoleTrap);
        }
        switch (childStructure.kind) {
            case StructureKind.CallSignature:
                structure.callSignatures.push(childStructure);
                break;
            case StructureKind.ConstructSignature:
                structure.constructSignatures.push(childStructure);
                break;
            case StructureKind.GetAccessor:
                structure.getAccessors.push(childStructure);
                break;
            case StructureKind.IndexSignature:
                structure.indexSignatures.push(childStructure);
                break;
            case StructureKind.MethodSignature:
                structure.methods.push(childStructure);
                break;
            case StructureKind.PropertySignature:
                structure.properties.push(childStructure);
                break;
            case StructureKind.SetAccessor:
                structure.setAccessors.push(childStructure);
                break;
            default:
                return reportConversionFailure("unable to convert member of TypeElementMemberedTypeNode", member, memberedTypeNode, consoleTrap);
        }
    }
    return structure;
}
function convertTypeOperatorNode(typeNode, consoleTrap, subStructureResolver) {
    const structure = convertTypeNode(typeNode.getTypeNode(), consoleTrap, subStructureResolver);
    if (!structure)
        return null;
    switch (typeNode.getOperator()) {
        case SyntaxKind.ReadonlyKeyword:
            return prependPrefixOperator("readonly", structure);
        case SyntaxKind.KeyOfKeyword:
            return prependPrefixOperator("keyof", structure);
        case SyntaxKind.UniqueKeyword:
            return prependPrefixOperator("unique", structure);
        // no other possibilities
        default:
            return null;
    }
}
function convertImportTypeNode(importTypeNode, consoleTrap, subStructureResolver) {
    const argStructure = convertTypeNode(importTypeNode.getArgument(), consoleTrap, subStructureResolver);
    if (!argStructure) {
        return reportConversionFailure("no arguments structure", importTypeNode, importTypeNode.getArgument(), consoleTrap);
    }
    if (argStructure.kind !== TypeStructureKind.String) {
        return reportConversionFailure("expected string arg structure", importTypeNode, importTypeNode.getArgument(), consoleTrap);
    }
    const attrNodes = importTypeNode.getAttributes();
    let attrs;
    if (attrNodes) {
        const elementNodes = attrNodes.getElements();
        attrs = elementNodes.map((node) => subStructureResolver(node));
    }
    else {
        attrs = [];
    }
    const qualifierNode = importTypeNode.getQualifier();
    let qualifier;
    if (qualifierNode) {
        const qStructure = composeQualifiedName(qualifierNode);
        if (typeof qStructure === "string")
            qualifier = LiteralTypeStructureImpl.get(qStructure);
        else
            qualifier = qStructure;
    }
    else {
        qualifier = null;
    }
    const importTypeStructure = new ImportTypeStructureImpl(argStructure, attrs, qualifier, []);
    return convertAndAppendChildTypes(importTypeNode.getTypeArguments(), importTypeStructure, consoleTrap, subStructureResolver);
}
function prependPrefixOperator(operator, typeStructure) {
    if (typeStructure instanceof PrefixOperatorsTypeStructureImpl) {
        typeStructure.operators.unshift(operator);
        return typeStructure;
    }
    return new PrefixOperatorsTypeStructureImpl([operator], typeStructure);
}
function convertNamedTupleMemberNode(typeNode, consoleTrap, subStructureResolver) {
    const name = typeNode.getName();
    const isType_node = typeNode.getTypeNode();
    const isType_TypeStructure = convertTypeNode(isType_node, consoleTrap, subStructureResolver);
    if (!isType_TypeStructure)
        return null;
    const node = new NamedTupleMemberTypeStructureImpl(name, isType_TypeStructure);
    if (typeNode.getDotDotDotToken()) {
        node.hasDotDotDotToken = true;
    }
    if (typeNode.hasQuestionToken()) {
        node.hasQuestionToken = true;
    }
    for (const docNode of typeNode.getJsDocs()) {
        const jsDoc = subStructureResolver(docNode);
        if (jsDoc.kind === StructureKind.JSDoc)
            node.docs.push(jsDoc);
    }
    return node;
}
function convertAndAppendChildTypes(childTypeNodes, structureWithChildren, consoleTrap, subStructureResolver) {
    const success = childTypeNodes.every((typeNode) => {
        const childStructure = convertTypeNode(typeNode, consoleTrap, subStructureResolver);
        if (childStructure) {
            structureWithChildren.childTypes.push(childStructure);
            return true;
        }
        return false;
    });
    return success ? structureWithChildren : null;
}
function reportConversionFailure(prefixMessage, failingNode, failingTypeNode, consoleTrap) {
    const pos = failingNode.getPos();
    const { line, column } = failingNode
        .getSourceFile()
        .getLineAndColumnAtPos(pos);
    consoleTrap(`${prefixMessage}: "${failingNode.getKindName()}" at line ${line}, column ${column}`, failingTypeNode);
    return null;
}

// #region preamble
function getAugmentedStructure(rootNode, userConsole, assertNoFailures, kind) {
    if (kind !== undefined &&
        StructureKindToSyntaxKindMap.get(kind) !== rootNode.getKind()) {
        throw new Error("Root node kind does not match!");
    }
    const { map, rootStructure } = structureImplToNodeMap(rootNode);
    assert(map.size > 0, "we should have some structures");
    const subFailures = [];
    const failures = buildTypesForStructures(map, userConsole, (nodeWithStructure) => {
        const subStructureResults = getAugmentedStructure(nodeWithStructure, userConsole, false);
        subFailures.push(...subStructureResults.failures);
        return subStructureResults.rootStructure;
    }, convertTypeNode);
    failures.push(...subFailures);
    if (assertNoFailures) {
        assert(failures.length === 0, "caller required no failures, but we did fail");
    }
    if (kind !== undefined) {
        assert.equal(rootStructure.kind, kind, "we didn't return the structure kind we were supposed to?");
    }
    return {
        rootStructure,
        failures,
    };
}

function VoidNodeToStructureConsole(message, failingNode) {
}

let ParseLiteralProject;
function parseLiteralType(type) {
    let name = "SOMERANDOMSTRING_";
    for (let i = 0; i < 10; i++) {
        name += String.fromCharCode(Math.floor(Math.random() * 26) + 65);
    }
    ParseLiteralProject ??= defineProject();
    const tempFile = ParseLiteralProject.createSourceFile("tempFile.ts");
    try {
        const typeAlias = tempFile.addTypeAlias({
            name,
            type,
        });
        const { typeStructure } = getAugmentedStructure(typeAlias, VoidNodeToStructureConsole, true, StructureKind.TypeAlias).rootStructure;
        return typeStructure;
    }
    finally {
        // You might wonder, "why not just empty the file and reuse it?" - this is safer.
        ParseLiteralProject.removeSourceFile(tempFile);
    }
}
function defineProject() {
    const TSC_CONFIG = {
        compilerOptions: {
            lib: ["es2022"],
            module: ModuleKind.ESNext,
            target: ScriptTarget.ESNext,
            moduleResolution: ModuleResolutionKind.NodeNext,
            sourceMap: true,
            declaration: true,
        },
        skipAddingFilesFromTsConfig: true,
        skipFileDependencyResolution: true,
        useInMemoryFileSystem: true,
    };
    return new Project(TSC_CONFIG);
}

function isExpressionStructure(structure) {
    switch (structure.kind) {
        case ExpressionStructureKind.Literal:
        case ExpressionStructureKind.QualifiedName:
        case ExpressionStructureKind.UnknownString:
            return true;
    }
    return false;
}

class ExpressionStructureBase extends WriterStructuresBase {
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        // do nothing, expression structures are typically leaves
    }
}

class ExpressionStructureClassesMapClass extends Map {
    clone(structure) {
        return this.get(structure.kind).clone(structure);
    }
    cloneArray(structures) {
        return structures.map((structure) => this.clone(structure));
    }
}
const ExpressionStructureClassesMap = new ExpressionStructureClassesMapClass();

/** For unparsed strings the user provides.  You should never need to construct these manually.  */
class LiteralExpressionImpl extends ExpressionStructureBase {
    static clone(other) {
        return new LiteralExpressionImpl(other.value);
    }
    kind = ExpressionStructureKind.Literal;
    value;
    constructor(value) {
        super();
        this.value = value;
    }
    [WRITER_FUNCTION_KEY](writer) {
        if (typeof this.value === "string")
            writer.quote(this.value);
        else
            writer.write(this.value.toString());
        if (typeof this.value === "bigint")
            writer.write("n");
    }
}
ExpressionStructureClassesMap.set(ExpressionStructureKind.Literal, LiteralExpressionImpl);

class QualifiedNameExpressionImpl extends ExpressionStructureBase {
    static clone(other) {
        return new QualifiedNameExpressionImpl(other.names);
    }
    kind = ExpressionStructureKind.QualifiedName;
    names;
    constructor(names) {
        super();
        this.names = names.slice();
    }
    [WRITER_FUNCTION_KEY](writer) {
        writer.write(this.names.join("."));
    }
}
ExpressionStructureClassesMap.set(ExpressionStructureKind.QualifiedName, QualifiedNameExpressionImpl);

/** For unparsed strings the user provides.  You should never need to construct these manually.  */
class UnknownStringExpressionImpl extends ExpressionStructureBase {
    static clone(other) {
        return new UnknownStringExpressionImpl(other.value);
    }
    kind = ExpressionStructureKind.UnknownString;
    value;
    constructor(value) {
        super();
        this.value = value;
    }
    [WRITER_FUNCTION_KEY](writer) {
        writer.write(this.value);
    }
}
ExpressionStructureClassesMap.set(ExpressionStructureKind.UnknownString, UnknownStringExpressionImpl);

//#region preamble
function JSDocableNodeStructureMixin(baseClass, context) {
    class JSDocableNodeStructureMixin extends baseClass {
        docs = [];
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            if (source.docs) {
                target.docs.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.JSDoc, StructureClassesMap.forceArray(source.docs)));
            }
        }
        toJSON() {
            const rv = super.toJSON();
            rv.docs = this.docs;
            return rv;
        }
    }
    return JSDocableNodeStructureMixin;
}

//#region preamble
function ParameteredNodeStructureMixin(baseClass, context) {
    class ParameteredNodeStructureMixin extends baseClass {
        parameters = [];
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            if (source.parameters) {
                target.parameters.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.Parameter, StructureClassesMap.forceArray(source.parameters)));
            }
        }
        toJSON() {
            const rv = super.toJSON();
            rv.parameters = this.parameters;
            return rv;
        }
    }
    return ParameteredNodeStructureMixin;
}

//#region preamble
function ReturnTypedNodeStructureMixin(baseClass, context) {
    class ReturnTypedNodeStructureMixin extends baseClass {
        #returnTypeAccessors;
        // overridden in constructor
        returnType = undefined;
        constructor() {
            super();
            // returnType is getting lost in ts-morph clone operations
            this.#returnTypeAccessors = TypeAccessors.buildTypeAccessors(this, "returnType");
        }
        get returnTypeStructure() {
            return this.#returnTypeAccessors.typeStructure;
        }
        set returnTypeStructure(value) {
            this.#returnTypeAccessors.typeStructure = value;
        }
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            const { returnTypeStructure } = source;
            if (returnTypeStructure) {
                target.returnTypeStructure =
                    TypeStructureClassesMap.clone(returnTypeStructure);
            }
            else if (source.returnType) {
                target.returnType = source.returnType;
            }
        }
        /** @internal */
        *[STRUCTURE_CHILDREN]() {
            yield* super[STRUCTURE_CHILDREN]();
            if (typeof this.returnTypeStructure === "object")
                yield this.returnTypeStructure;
        }
        toJSON() {
            const rv = super.toJSON();
            if (this.returnType) {
                rv.returnType = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.returnType);
            }
            else {
                rv.returnType = undefined;
            }
            return rv;
        }
    }
    return ReturnTypedNodeStructureMixin;
}

//#region preamble
function TypeParameteredNodeStructureMixin(baseClass, context) {
    class TypeParameteredNodeStructureMixin extends baseClass {
        typeParameters = [];
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            if (source.typeParameters) {
                target.typeParameters.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.TypeParameter, StructureClassesMap.forceArray(source.typeParameters)));
            }
        }
        toJSON() {
            const rv = super.toJSON();
            rv.typeParameters = this.typeParameters;
            return rv;
        }
    }
    return TypeParameteredNodeStructureMixin;
}

//#region preamble
//#endregion preamble
const CallSignatureDeclarationStructureBase = MultiMixinBuilder([
    ParameteredNodeStructureMixin,
    ReturnTypedNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class CallSignatureDeclarationImpl extends CallSignatureDeclarationStructureBase {
    kind = StructureKind.CallSignature;
    /**
     * Create a `CallSignatureDeclarationImpl` from a `CallSignatureDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new CallSignatureDeclarationImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.CallSignature, CallSignatureDeclarationImpl);

//#region preamble
function AbstractableNodeStructureMixin(baseClass, context) {
    class AbstractableNodeStructureMixin extends baseClass {
        isAbstract = false;
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            target.isAbstract = source.isAbstract ?? false;
        }
        toJSON() {
            const rv = super.toJSON();
            rv.isAbstract = this.isAbstract;
            return rv;
        }
    }
    return AbstractableNodeStructureMixin;
}

//#region preamble
function AmbientableNodeStructureMixin(baseClass, context) {
    class AmbientableNodeStructureMixin extends baseClass {
        hasDeclareKeyword = false;
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            target.hasDeclareKeyword = source.hasDeclareKeyword ?? false;
        }
        toJSON() {
            const rv = super.toJSON();
            rv.hasDeclareKeyword = this.hasDeclareKeyword;
            return rv;
        }
    }
    return AmbientableNodeStructureMixin;
}

//#region preamble
function DecoratableNodeStructureMixin(baseClass, context) {
    class DecoratableNodeStructureMixin extends baseClass {
        decorators = [];
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            if (source.decorators) {
                target.decorators.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.Decorator, StructureClassesMap.forceArray(source.decorators)));
            }
        }
        toJSON() {
            const rv = super.toJSON();
            rv.decorators = this.decorators;
            return rv;
        }
    }
    return DecoratableNodeStructureMixin;
}

//#region preamble
function ExportableNodeStructureMixin(baseClass, context) {
    class ExportableNodeStructureMixin extends baseClass {
        isDefaultExport = false;
        isExported = false;
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            target.isDefaultExport = source.isDefaultExport ?? false;
            target.isExported = source.isExported ?? false;
        }
        toJSON() {
            const rv = super.toJSON();
            rv.isDefaultExport = this.isDefaultExport;
            rv.isExported = this.isExported;
            return rv;
        }
    }
    return ExportableNodeStructureMixin;
}

//#region preamble
function NameableNodeStructureMixin(baseClass, context) {
    class NameableNodeStructureMixin extends baseClass {
        name = undefined;
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            if (source.name) {
                target.name = source.name;
            }
        }
        toJSON() {
            const rv = super.toJSON();
            if (this.name) {
                rv.name = this.name;
            }
            else {
                rv.name = undefined;
            }
            return rv;
        }
    }
    return NameableNodeStructureMixin;
}

class TypeStructureSequence extends ShadowArrayImpl {
    static createProxy(innerElements) {
        return new TypeStructureSequence(innerElements).proxy;
    }
    [BUILD_ARRAY_WRAPPER](...innerElements) {
        return TypeStructureSequence.createProxy(innerElements);
    }
    [CONVERT_OUTER_TO_INNER](outerType) {
        // FIXME: writer functions often come from known type structures.
        if (typeof outerType === "function") {
            const structure = WriterStructuresBase.getWriterStructureForCallback(outerType);
            if (structure)
                return structure;
            return new WriterTypeStructureImpl(outerType);
        }
        return parseLiteralType(outerType);
    }
}

//#region preamble
function AsyncableNodeStructureMixin(baseClass, context) {
    class AsyncableNodeStructureMixin extends baseClass {
        isAsync = false;
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            target.isAsync = source.isAsync ?? false;
        }
        toJSON() {
            const rv = super.toJSON();
            rv.isAsync = this.isAsync;
            return rv;
        }
    }
    return AsyncableNodeStructureMixin;
}

//#region preamble
function ExclamationTokenableNodeStructureMixin(baseClass, context) {
    class ExclamationTokenableNodeStructureMixin extends baseClass {
        hasExclamationToken = false;
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            target.hasExclamationToken = source.hasExclamationToken ?? false;
        }
        toJSON() {
            const rv = super.toJSON();
            rv.hasExclamationToken = this.hasExclamationToken;
            return rv;
        }
    }
    return ExclamationTokenableNodeStructureMixin;
}

//#region preamble
function GeneratorableNodeStructureMixin(baseClass, context) {
    class GeneratorableNodeStructureMixin extends baseClass {
        isGenerator = false;
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            target.isGenerator = source.isGenerator ?? false;
        }
        toJSON() {
            const rv = super.toJSON();
            rv.isGenerator = this.isGenerator;
            return rv;
        }
    }
    return GeneratorableNodeStructureMixin;
}

//#region preamble
function InitializerExpressionableNodeStructureMixin(baseClass, context) {
    class InitializerExpressionableNodeStructureMixin extends baseClass {
        initializer = undefined;
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            if (source.initializer) {
                target.initializer = source.initializer;
            }
        }
        toJSON() {
            const rv = super.toJSON();
            if (this.initializer) {
                rv.initializer = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.initializer);
            }
            else {
                rv.initializer = undefined;
            }
            return rv;
        }
    }
    return InitializerExpressionableNodeStructureMixin;
}

//#region preamble
function OverrideableNodeStructureMixin(baseClass, context) {
    class OverrideableNodeStructureMixin extends baseClass {
        hasOverrideKeyword = false;
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            target.hasOverrideKeyword = source.hasOverrideKeyword ?? false;
        }
        toJSON() {
            const rv = super.toJSON();
            rv.hasOverrideKeyword = this.hasOverrideKeyword;
            return rv;
        }
    }
    return OverrideableNodeStructureMixin;
}

//#region preamble
function QuestionTokenableNodeStructureMixin(baseClass, context) {
    class QuestionTokenableNodeStructureMixin extends baseClass {
        hasQuestionToken = false;
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            target.hasQuestionToken = source.hasQuestionToken ?? false;
        }
        toJSON() {
            const rv = super.toJSON();
            rv.hasQuestionToken = this.hasQuestionToken;
            return rv;
        }
    }
    return QuestionTokenableNodeStructureMixin;
}

//#region preamble
function ReadonlyableNodeStructureMixin(baseClass, context) {
    class ReadonlyableNodeStructureMixin extends baseClass {
        isReadonly = false;
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            target.isReadonly = source.isReadonly ?? false;
        }
        toJSON() {
            const rv = super.toJSON();
            rv.isReadonly = this.isReadonly;
            return rv;
        }
    }
    return ReadonlyableNodeStructureMixin;
}

//#region preamble
function ScopedNodeStructureMixin(baseClass, context) {
    class ScopedNodeStructureMixin extends baseClass {
        scope = undefined;
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            if (source.scope) {
                target.scope = source.scope;
            }
        }
        toJSON() {
            const rv = super.toJSON();
            if (this.scope) {
                rv.scope = this.scope;
            }
            else {
                rv.scope = undefined;
            }
            return rv;
        }
    }
    return ScopedNodeStructureMixin;
}

/**
 * For `WriterFunction` objects the user provides.  You should never need to construct these manually.
 * @deprecated
 */
class UnknownWriterStatementImpl extends StatementStructuresBase {
    static clone(other) {
        return new UnknownWriterStatementImpl(other[GET_OUTER_TYPE]());
    }
    kind = StatementStructureKind.UnknownWriter;
    constructor(writer) {
        super();
        this[WRITER_FUNCTION_KEY] = writer;
    }
    /** @internal */
    [WRITER_FUNCTION_KEY];
    [GET_OUTER_TYPE]() {
        return this[WRITER_FUNCTION_KEY];
    }
}
StatementStructureClassesMap.set(StatementStructureKind.UnknownWriter, UnknownWriterStatementImpl);

class StatementsSequence extends ShadowArrayImpl {
    static createProxy(innerElements) {
        return new StatementsSequence(innerElements).proxy;
    }
    [BUILD_ARRAY_WRAPPER](...innerElements) {
        return StatementsSequence.createProxy(innerElements);
    }
    [CONVERT_OUTER_TO_INNER](outerType) {
        if (typeof outerType === "string") {
            return new UnknownStringStatementImpl(outerType);
        }
        if (typeof outerType === "object") {
            switch (outerType.kind) {
                case StructureKind.Class:
                case StructureKind.Enum:
                case StructureKind.ExportAssignment:
                case StructureKind.ExportDeclaration:
                case StructureKind.Function:
                case StructureKind.ImportDeclaration:
                case StructureKind.Interface:
                case StructureKind.Module:
                case StructureKind.TypeAlias:
                case StructureKind.VariableStatement:
                    return outerType;
                default:
                    throw new Error("unknown statement: " + JSON.stringify(outerType));
            }
        }
        const structure = WriterStructuresBase.getWriterStructureForCallback(outerType);
        if (structure)
            return structure;
        return new UnknownWriterStatementImpl(outerType);
    }
}

function isStatementStructure(structure) {
    switch (structure.kind) {
        case StatementStructureKind.Block:
        case StatementStructureKind.Keyword:
        case StatementStructureKind.UnknownString:
        case StatementStructureKind.UnknownWriter:
            return true;
    }
    return isTSMorphStatementStructure(structure);
}

//#region preamble
function StatementedNodeStructureMixin(baseClass, context) {
    class StatementedNodeStructureMixin extends baseClass {
        statements;
        statementsSequence = [];
        constructor() {
            super();
            this.statements = StatementsSequence.createProxy(this.statementsSequence);
        }
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            if (source instanceof StatementedNodeStructureMixin) {
                target.statementsSequence.push(...StatementStructureClassesMap.cloneArray(source.statementsSequence));
                return;
            }
            let statementsArray = [];
            if (Array.isArray(source.statements)) {
                statementsArray = source.statements;
            }
            else if (source.statements !== undefined) {
                statementsArray = [source.statements];
            }
            target.statements.push(...statementsArray.map((statement) => StatementedNodeStructureMixin.#cloneStatement(statement)));
        }
        static #cloneStatement(source) {
            if (typeof source !== "object") {
                return source;
            }
            return StructureClassesMap.clone(source);
        }
        /** @internal */
        *[STRUCTURE_CHILDREN]() {
            yield* this.statementsSequence;
            for (const structure of super[STRUCTURE_CHILDREN]()) {
                if (!isStatementStructure(structure)) {
                    yield structure;
                }
            }
        }
        toJSON() {
            const rv = super.toJSON();
            rv.statements = this.statements.map((value) => {
                if (typeof value === "object") {
                    return value;
                }
                return StandardStructureBase[REPLACE_WRITER_WITH_STRING](value);
            });
            return rv;
        }
    }
    return StatementedNodeStructureMixin;
}

//#region preamble
function TypedNodeStructureMixin(baseClass, context) {
    class TypedNodeStructureMixin extends baseClass {
        #typeAccessors;
        // overridden in constructor
        type = undefined;
        constructor() {
            super();
            // type is getting lost in ts-morph clone operations
            this.#typeAccessors = TypeAccessors.buildTypeAccessors(this, "type");
        }
        get typeStructure() {
            return this.#typeAccessors.typeStructure;
        }
        set typeStructure(value) {
            this.#typeAccessors.typeStructure = value;
        }
        /** @internal */
        static [COPY_FIELDS](source, target) {
            super[COPY_FIELDS](source, target);
            const { typeStructure } = source;
            if (typeStructure) {
                target.typeStructure = TypeStructureClassesMap.clone(typeStructure);
            }
            else if (source.type) {
                target.type = source.type;
            }
        }
        /** @internal */
        *[STRUCTURE_CHILDREN]() {
            yield* super[STRUCTURE_CHILDREN]();
            if (typeof this.typeStructure === "object")
                yield this.typeStructure;
        }
        toJSON() {
            const rv = super.toJSON();
            if (this.type) {
                rv.type = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.type);
            }
            else {
                rv.type = undefined;
            }
            return rv;
        }
    }
    return TypedNodeStructureMixin;
}

/** @deprecated Use `Map.prototype.getOrInsertComputed(), available in NodeJS 26`*/
class DefaultMap extends Map {
    getDefault(key, builder) {
        let value = this.get(key);
        if (!value) {
            value = builder();
            this.set(key, value);
        }
        return value;
    }
}
/** @deprecated Use `WeakMap.prototype.getOrInsertComputed(), available in NodeJS 26`*/
class DefaultWeakMap extends WeakMap {
    getDefault(key, builder) {
        let value = this.get(key);
        if (!value) {
            value = builder();
            this.set(key, value);
        }
        return value;
    }
}

/** @internal */
class MemberedStatementsKeyClass {
    fieldKey;
    statementGroupKey;
    purpose;
    isFieldStatic;
    fieldType;
    isGroupStatic;
    groupType;
    constructor(fieldKey, statementGroupKey, purpose, fieldTypeContext, groupTypeContext) {
        this.fieldKey = fieldKey;
        this.statementGroupKey = statementGroupKey;
        this.purpose = purpose;
        const [isFieldStatic, fieldType] = fieldTypeContext ?? [false, undefined];
        this.isFieldStatic = isFieldStatic;
        this.fieldType = fieldType;
        const [isGroupStatic, groupType] = groupTypeContext ?? [false, undefined];
        this.isGroupStatic = isGroupStatic;
        this.groupType = groupType;
    }
    toJSON() {
        return {
            fieldKey: this.fieldKey,
            statementGroupKey: this.statementGroupKey,
            purpose: this.purpose,
        };
    }
}

//#region preamble
//#endregion preamble
const ClassDeclarationStructureBase = MultiMixinBuilder([
    NameableNodeStructureMixin,
    AbstractableNodeStructureMixin,
    DecoratableNodeStructureMixin,
    ExportableNodeStructureMixin,
    AmbientableNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class ClassDeclarationImpl extends ClassDeclarationStructureBase {
    kind = StructureKind.Class;
    #extendsAccessors;
    ctors = [];
    // overridden in constructor
    extends = undefined;
    getAccessors = [];
    implements;
    implementsSequence = [];
    methods = [];
    properties = [];
    setAccessors = [];
    staticBlocks = [];
    constructor() {
        super();
        // extends is getting lost in ts-morph clone operations
        this.#extendsAccessors = TypeAccessors.buildTypeAccessors(this, "extends");
        this.implements = TypeStructureSequence.createProxy(this.implementsSequence);
    }
    get extendsStructure() {
        return this.#extendsAccessors.typeStructure;
    }
    set extendsStructure(value) {
        this.#extendsAccessors.typeStructure = value;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.ctors) {
            target.ctors.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.Constructor, StructureClassesMap.forceArray(source.ctors)));
        }
        const { extendsStructure } = source;
        if (extendsStructure) {
            target.extendsStructure = TypeStructureClassesMap.clone(extendsStructure);
        }
        else if (source.extends) {
            target.extends = source.extends;
        }
        if (source.getAccessors) {
            target.getAccessors.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.GetAccessor, StructureClassesMap.forceArray(source.getAccessors)));
        }
        if (source instanceof ClassDeclarationImpl) {
            target.implementsSequence.push(...TypeStructureClassesMap.cloneArray(source.implementsSequence));
        }
        else if (Array.isArray(source.implements)) {
            target.implements.push(...source.implements);
        }
        else if (source.implements !== undefined) {
            target.implements.push(source.implements);
        }
        if (source.methods) {
            target.methods.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.Method, StructureClassesMap.forceArray(source.methods)));
        }
        if (source.properties) {
            target.properties.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.Property, StructureClassesMap.forceArray(source.properties)));
        }
        if (source.setAccessors) {
            target.setAccessors.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.SetAccessor, StructureClassesMap.forceArray(source.setAccessors)));
        }
        if (source.staticBlocks) {
            target.staticBlocks.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.ClassStaticBlock, StructureClassesMap.forceArray(source.staticBlocks)));
        }
    }
    /**
     * Create a `ClassDeclarationImpl` from a `ClassDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ClassDeclarationImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    /** @internal */
    [GET_OUTER_TYPE]() {
        return this;
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        if (typeof this.extendsStructure === "object")
            yield this.extendsStructure;
        yield* this.implementsSequence;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.ctors = this.ctors;
        if (this.extends) {
            rv.extends = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.extends);
        }
        else {
            rv.extends = undefined;
        }
        rv.getAccessors = this.getAccessors;
        rv.implements = this.implements.map((value) => {
            return StandardStructureBase[REPLACE_WRITER_WITH_STRING](value);
        });
        rv.kind = this.kind;
        rv.methods = this.methods;
        rv.properties = this.properties;
        rv.setAccessors = this.setAccessors;
        rv.staticBlocks = this.staticBlocks;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.Class, ClassDeclarationImpl);

//#region preamble
//#endregion preamble
const ClassStaticBlockDeclarationStructureBase = MultiMixinBuilder([StatementedNodeStructureMixin, JSDocableNodeStructureMixin, StructureMixin], StandardStructureBase);
class ClassStaticBlockDeclarationImpl extends ClassStaticBlockDeclarationStructureBase {
    kind = StructureKind.ClassStaticBlock;
    /**
     * Create a `ClassStaticBlockDeclarationImpl` from a `ClassStaticBlockDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ClassStaticBlockDeclarationImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.ClassStaticBlock, ClassStaticBlockDeclarationImpl);

//#region preamble
//#endregion preamble
const ConstructorDeclarationStructureBase = MultiMixinBuilder([
    ScopedNodeStructureMixin,
    StatementedNodeStructureMixin,
    ParameteredNodeStructureMixin,
    ReturnTypedNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class ConstructorDeclarationImpl extends ConstructorDeclarationStructureBase {
    kind = StructureKind.Constructor;
    overloads = [];
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.overloads) {
            target.overloads.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.ConstructorOverload, StructureClassesMap.forceArray(source.overloads)));
        }
    }
    /**
     * Create a `ConstructorDeclarationImpl` from a `ConstructorDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ConstructorDeclarationImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    static fromSignature(signature) {
        const declaration = new ConstructorDeclarationImpl();
        declaration.docs.push(...StructureClassesMap.cloneArray(signature.docs));
        declaration.leadingTrivia.push(...signature.leadingTrivia);
        declaration.parameters.push(...StructureClassesMap.cloneArray(signature.parameters));
        if (signature.returnTypeStructure) {
            declaration.returnTypeStructure = TypeStructureClassesMap.clone(signature.returnTypeStructure);
        }
        declaration.trailingTrivia.push(...signature.trailingTrivia);
        declaration.typeParameters.push(...StructureClassesMap.cloneArray(signature.typeParameters));
        return declaration;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        rv.overloads = this.overloads;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.Constructor, ConstructorDeclarationImpl);

//#region preamble
//#endregion preamble
const ConstructorDeclarationOverloadStructureBase = MultiMixinBuilder([
    ScopedNodeStructureMixin,
    ParameteredNodeStructureMixin,
    ReturnTypedNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class ConstructorDeclarationOverloadImpl extends ConstructorDeclarationOverloadStructureBase {
    kind = StructureKind.ConstructorOverload;
    /**
     * Create a `ConstructorDeclarationOverloadImpl` from a `ConstructorDeclarationOverloadStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ConstructorDeclarationOverloadImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.ConstructorOverload, ConstructorDeclarationOverloadImpl);

//#region preamble
//#endregion preamble
const ConstructSignatureDeclarationStructureBase = MultiMixinBuilder([
    ParameteredNodeStructureMixin,
    ReturnTypedNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class ConstructSignatureDeclarationImpl extends ConstructSignatureDeclarationStructureBase {
    kind = StructureKind.ConstructSignature;
    /**
     * Create a `ConstructSignatureDeclarationImpl` from a `ConstructSignatureDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ConstructSignatureDeclarationImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.ConstructSignature, ConstructSignatureDeclarationImpl);

//#region preamble
//#endregion preamble
const DecoratorStructureBase = MultiMixinBuilder([NamedNodeStructureMixin, StructureMixin], StandardStructureBase);
class DecoratorImpl extends DecoratorStructureBase {
    kind = StructureKind.Decorator;
    /**
     * Arguments for a decorator factory.
     * @remarks Provide an empty array to make the structure a decorator factory.
     */
    arguments = [];
    typeArguments = [];
    constructor(name) {
        super();
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (Array.isArray(source.arguments)) {
            target.arguments.push(...source.arguments);
        }
        else if (source.arguments !== undefined) {
            target.arguments.push(source.arguments);
        }
        if (Array.isArray(source.typeArguments)) {
            target.typeArguments.push(...source.typeArguments);
        }
        else if (source.typeArguments !== undefined) {
            target.typeArguments.push(source.typeArguments);
        }
    }
    /**
     * Create a `DecoratorImpl` from a `DecoratorStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new DecoratorImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.arguments = this.arguments.map((value) => {
            return StandardStructureBase[REPLACE_WRITER_WITH_STRING](value);
        });
        rv.kind = this.kind;
        rv.typeArguments = this.typeArguments;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.Decorator, DecoratorImpl);

//#region preamble
//#endregion preamble
const EnumDeclarationStructureBase = MultiMixinBuilder([
    ExportableNodeStructureMixin,
    AmbientableNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class EnumDeclarationImpl extends EnumDeclarationStructureBase {
    kind = StructureKind.Enum;
    isConst = false;
    members = [];
    constructor(name) {
        super();
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        target.isConst = source.isConst ?? false;
        if (source.members) {
            target.members.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.EnumMember, StructureClassesMap.forceArray(source.members)));
        }
    }
    /**
     * Create a `EnumDeclarationImpl` from a `EnumDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new EnumDeclarationImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    /** @internal */
    [GET_OUTER_TYPE]() {
        return this;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.isConst = this.isConst;
        rv.kind = this.kind;
        rv.members = this.members;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.Enum, EnumDeclarationImpl);

//#region preamble
//#endregion preamble
const EnumMemberStructureBase = MultiMixinBuilder([
    InitializerExpressionableNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class EnumMemberImpl extends EnumMemberStructureBase {
    kind = StructureKind.EnumMember;
    /** Convenience property for setting the initializer. */
    value = undefined;
    constructor(name) {
        super();
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.value) {
            target.value = source.value;
        }
    }
    /**
     * Create a `EnumMemberImpl` from a `EnumMemberStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new EnumMemberImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        if (this.value) {
            rv.value = this.value;
        }
        else {
            rv.value = undefined;
        }
        return rv;
    }
}
StructureClassesMap.set(StructureKind.EnumMember, EnumMemberImpl);

//#region preamble
//#endregion preamble
const ExportAssignmentStructureBase = MultiMixinBuilder([JSDocableNodeStructureMixin, StructureMixin], StandardStructureBase);
class ExportAssignmentImpl extends ExportAssignmentStructureBase {
    kind = StructureKind.ExportAssignment;
    expression;
    isExportEquals = false;
    constructor(expression) {
        super();
        this.expression = expression;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        target.expression = source.expression;
        target.isExportEquals = source.isExportEquals ?? false;
    }
    /**
     * Create a `ExportAssignmentImpl` from a `ExportAssignmentStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ExportAssignmentImpl(source.expression);
        this[COPY_FIELDS](source, target);
        return target;
    }
    /** @internal */
    [GET_OUTER_TYPE]() {
        return this;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.expression = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.expression);
        rv.isExportEquals = this.isExportEquals;
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.ExportAssignment, ExportAssignmentImpl);

//#region preamble
//#endregion preamble
const ExportDeclarationStructureBase = MultiMixinBuilder([StructureMixin], StandardStructureBase);
class ExportDeclarationImpl extends ExportDeclarationStructureBase {
    kind = StructureKind.ExportDeclaration;
    attributes;
    isTypeOnly = false;
    moduleSpecifier = undefined;
    namedExports = [];
    namespaceExport = undefined;
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.attributes) {
            target.attributes = [];
            target.attributes.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.ImportAttribute, StructureClassesMap.forceArray(source.attributes)));
        }
        target.isTypeOnly = source.isTypeOnly ?? false;
        if (source.moduleSpecifier) {
            target.moduleSpecifier = source.moduleSpecifier;
        }
        if (source.namedExports) {
            target.namedExports.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.ExportSpecifier, StructureClassesMap.forceArray(source.namedExports)));
        }
        if (source.namespaceExport) {
            target.namespaceExport = source.namespaceExport;
        }
    }
    /**
     * Create a `ExportDeclarationImpl` from a `ExportDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ExportDeclarationImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    /** @internal */
    [GET_OUTER_TYPE]() {
        return this;
    }
    toJSON() {
        const rv = super.toJSON();
        if (this.attributes) {
            rv.attributes = this.attributes;
        }
        else {
            rv.attributes = undefined;
        }
        rv.isTypeOnly = this.isTypeOnly;
        rv.kind = this.kind;
        if (this.moduleSpecifier) {
            rv.moduleSpecifier = this.moduleSpecifier;
        }
        else {
            rv.moduleSpecifier = undefined;
        }
        rv.namedExports = this.namedExports.map((value) => {
            if (typeof value === "object") {
                return value;
            }
            return StandardStructureBase[REPLACE_WRITER_WITH_STRING](value);
        });
        if (this.namespaceExport) {
            rv.namespaceExport = this.namespaceExport;
        }
        else {
            rv.namespaceExport = undefined;
        }
        return rv;
    }
}
StructureClassesMap.set(StructureKind.ExportDeclaration, ExportDeclarationImpl);

//#region preamble
//#endregion preamble
const ExportSpecifierStructureBase = MultiMixinBuilder([NamedNodeStructureMixin, StructureMixin], StandardStructureBase);
class ExportSpecifierImpl extends ExportSpecifierStructureBase {
    kind = StructureKind.ExportSpecifier;
    alias = undefined;
    isTypeOnly = false;
    constructor(name) {
        super();
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.alias) {
            target.alias = source.alias;
        }
        target.isTypeOnly = source.isTypeOnly ?? false;
    }
    /**
     * Create a `ExportSpecifierImpl` from a `ExportSpecifierStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ExportSpecifierImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        if (this.alias) {
            rv.alias = this.alias;
        }
        else {
            rv.alias = undefined;
        }
        rv.isTypeOnly = this.isTypeOnly;
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.ExportSpecifier, ExportSpecifierImpl);

//#region preamble
//#endregion preamble
const FunctionDeclarationStructureBase = MultiMixinBuilder([
    NameableNodeStructureMixin,
    AsyncableNodeStructureMixin,
    GeneratorableNodeStructureMixin,
    ExportableNodeStructureMixin,
    StatementedNodeStructureMixin,
    AmbientableNodeStructureMixin,
    ParameteredNodeStructureMixin,
    ReturnTypedNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class FunctionDeclarationImpl extends FunctionDeclarationStructureBase {
    kind = StructureKind.Function;
    overloads = [];
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.overloads) {
            target.overloads.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.FunctionOverload, StructureClassesMap.forceArray(source.overloads)));
        }
    }
    /**
     * Create a `FunctionDeclarationImpl` from a `FunctionDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new FunctionDeclarationImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    /** @internal */
    [GET_OUTER_TYPE]() {
        return this;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        rv.overloads = this.overloads;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.Function, FunctionDeclarationImpl);

//#region preamble
//#endregion preamble
const FunctionDeclarationOverloadStructureBase = MultiMixinBuilder([
    AsyncableNodeStructureMixin,
    GeneratorableNodeStructureMixin,
    ExportableNodeStructureMixin,
    AmbientableNodeStructureMixin,
    ParameteredNodeStructureMixin,
    ReturnTypedNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class FunctionDeclarationOverloadImpl extends FunctionDeclarationOverloadStructureBase {
    kind = StructureKind.FunctionOverload;
    /**
     * Create a `FunctionDeclarationOverloadImpl` from a `FunctionDeclarationOverloadStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new FunctionDeclarationOverloadImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.FunctionOverload, FunctionDeclarationOverloadImpl);

//#region preamble
//#endregion preamble
const GetAccessorDeclarationStructureBase = MultiMixinBuilder([
    AbstractableNodeStructureMixin,
    DecoratableNodeStructureMixin,
    ScopedNodeStructureMixin,
    StatementedNodeStructureMixin,
    ParameteredNodeStructureMixin,
    ReturnTypedNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class GetAccessorDeclarationImpl extends GetAccessorDeclarationStructureBase {
    kind = StructureKind.GetAccessor;
    isStatic;
    constructor(isStatic, name, returnType) {
        super();
        this.isStatic = isStatic;
        this.name = name;
        if (returnType) {
            this.returnTypeStructure = returnType;
        }
    }
    /**
     * Create a `GetAccessorDeclarationImpl` from a `GetAccessorDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new GetAccessorDeclarationImpl(source.isStatic ?? false, source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.isStatic = this.isStatic;
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.GetAccessor, GetAccessorDeclarationImpl);

//#region preamble
//#endregion preamble
const ImportAttributeStructureBase = MultiMixinBuilder([NamedNodeStructureMixin, StructureMixin], StandardStructureBase);
class ImportAttributeImpl extends ImportAttributeStructureBase {
    kind = StructureKind.ImportAttribute;
    /** Expression value. Quote this when providing a string. */
    value;
    constructor(name, value) {
        super();
        this.name = name;
        this.value = value;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        target.value = source.value;
    }
    /**
     * Create a `ImportAttributeImpl` from a `ImportAttributeStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ImportAttributeImpl(source.name, source.value);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        rv.value = this.value;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.ImportAttribute, ImportAttributeImpl);

//#region preamble
//#endregion preamble
const ImportDeclarationStructureBase = MultiMixinBuilder([StructureMixin], StandardStructureBase);
class ImportDeclarationImpl extends ImportDeclarationStructureBase {
    kind = StructureKind.ImportDeclaration;
    attributes;
    defaultImport = undefined;
    isTypeOnly = false;
    moduleSpecifier;
    namedImports = [];
    namespaceImport = undefined;
    constructor(moduleSpecifier) {
        super();
        this.moduleSpecifier = moduleSpecifier;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.attributes) {
            target.attributes = [];
            target.attributes.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.ImportAttribute, StructureClassesMap.forceArray(source.attributes)));
        }
        if (source.defaultImport) {
            target.defaultImport = source.defaultImport;
        }
        target.isTypeOnly = source.isTypeOnly ?? false;
        target.moduleSpecifier = source.moduleSpecifier;
        if (source.namedImports) {
            target.namedImports.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.ImportSpecifier, StructureClassesMap.forceArray(source.namedImports)));
        }
        if (source.namespaceImport) {
            target.namespaceImport = source.namespaceImport;
        }
    }
    static #namedImportsTypeFilter(namedImport, withTypes) {
        if (typeof namedImport !== "object") {
            throw new Error("cannot process string or writer functions");
        }
        return namedImport.isTypeOnly === withTypes;
    }
    /**
     * Create a `ImportDeclarationImpl` from a `ImportDeclarationStructure`.
     * @param source - The structure to clone.
     * @param withTypesArg - When "typesOnly", the clone has only type imports.  When "excludeTypes", the clone has no type imports.
     */
    static clone(source, withTypesArg) {
        const target = new ImportDeclarationImpl(source.moduleSpecifier);
        this[COPY_FIELDS](source, target);
        if (withTypesArg) {
            const typesOnly = withTypesArg === "typesOnly";
            const filteredImports = target.namedImports.filter((namedImport) => this.#namedImportsTypeFilter(namedImport, typesOnly));
            for (const namedImport of filteredImports) {
                namedImport.isTypeOnly = false;
            }
            target.namedImports.splice(0, target.namedImports.length, ...filteredImports);
            target.isTypeOnly = typesOnly;
            if (typesOnly)
                delete target.defaultImport;
        }
        return target;
    }
    /** @internal */
    [GET_OUTER_TYPE]() {
        return this;
    }
    toJSON() {
        const rv = super.toJSON();
        if (this.attributes) {
            rv.attributes = this.attributes;
        }
        else {
            rv.attributes = undefined;
        }
        if (this.defaultImport) {
            rv.defaultImport = this.defaultImport;
        }
        else {
            rv.defaultImport = undefined;
        }
        rv.isTypeOnly = this.isTypeOnly;
        rv.kind = this.kind;
        rv.moduleSpecifier = this.moduleSpecifier;
        rv.namedImports = this.namedImports.map((value) => {
            if (typeof value === "object") {
                return value;
            }
            return StandardStructureBase[REPLACE_WRITER_WITH_STRING](value);
        });
        if (this.namespaceImport) {
            rv.namespaceImport = this.namespaceImport;
        }
        else {
            rv.namespaceImport = undefined;
        }
        return rv;
    }
}
StructureClassesMap.set(StructureKind.ImportDeclaration, ImportDeclarationImpl);

//#region preamble
//#endregion preamble
const ImportSpecifierStructureBase = MultiMixinBuilder([NamedNodeStructureMixin, StructureMixin], StandardStructureBase);
class ImportSpecifierImpl extends ImportSpecifierStructureBase {
    kind = StructureKind.ImportSpecifier;
    alias = undefined;
    isTypeOnly = false;
    constructor(name) {
        super();
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.alias) {
            target.alias = source.alias;
        }
        target.isTypeOnly = source.isTypeOnly ?? false;
    }
    /**
     * Create a `ImportSpecifierImpl` from a `ImportSpecifierStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ImportSpecifierImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        if (this.alias) {
            rv.alias = this.alias;
        }
        else {
            rv.alias = undefined;
        }
        rv.isTypeOnly = this.isTypeOnly;
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.ImportSpecifier, ImportSpecifierImpl);

//#region preamble
//#endregion preamble
const IndexSignatureDeclarationStructureBase = MultiMixinBuilder([
    ReadonlyableNodeStructureMixin,
    ReturnTypedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class IndexSignatureDeclarationImpl extends IndexSignatureDeclarationStructureBase {
    kind = StructureKind.IndexSignature;
    #keyTypeAccessors;
    keyName = undefined;
    // overridden in constructor
    keyType = undefined;
    constructor() {
        super();
        // keyType is getting lost in ts-morph clone operations
        const keyTypeAccessors = new TypeAccessors();
        this.#keyTypeAccessors = keyTypeAccessors;
        Reflect.defineProperty(this, "keyType", {
            configurable: false,
            enumerable: true,
            get: function () {
                const type = keyTypeAccessors.type;
                return type !== undefined
                    ? StandardStructureBase[REPLACE_WRITER_WITH_STRING](type)
                    : undefined;
            },
            set: function (value) {
                keyTypeAccessors.type = value;
            },
        });
    }
    get keyTypeStructure() {
        return this.#keyTypeAccessors.typeStructure;
    }
    set keyTypeStructure(value) {
        this.#keyTypeAccessors.typeStructure = value;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.keyName) {
            target.keyName = source.keyName;
        }
        const { keyTypeStructure } = source;
        if (keyTypeStructure) {
            target.keyTypeStructure = TypeStructureClassesMap.clone(keyTypeStructure);
        }
        else if (source.keyType) {
            target.keyType = source.keyType;
        }
    }
    /**
     * Create a `IndexSignatureDeclarationImpl` from a `IndexSignatureDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new IndexSignatureDeclarationImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        if (typeof this.keyTypeStructure === "object")
            yield this.keyTypeStructure;
    }
    toJSON() {
        const rv = super.toJSON();
        if (this.keyName) {
            rv.keyName = this.keyName;
        }
        else {
            rv.keyName = undefined;
        }
        if (this.keyType) {
            rv.keyType = this.keyType;
        }
        else {
            rv.keyType = undefined;
        }
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.IndexSignature, IndexSignatureDeclarationImpl);

//#region preamble
//#endregion preamble
const InterfaceDeclarationStructureBase = MultiMixinBuilder([
    ExportableNodeStructureMixin,
    AmbientableNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class InterfaceDeclarationImpl extends InterfaceDeclarationStructureBase {
    kind = StructureKind.Interface;
    callSignatures = [];
    constructSignatures = [];
    extends;
    extendsSequence = [];
    getAccessors = [];
    indexSignatures = [];
    methods = [];
    properties = [];
    setAccessors = [];
    constructor(name) {
        super();
        this.extends = TypeStructureSequence.createProxy(this.extendsSequence);
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.callSignatures) {
            target.callSignatures.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.CallSignature, StructureClassesMap.forceArray(source.callSignatures)));
        }
        if (source.constructSignatures) {
            target.constructSignatures.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.ConstructSignature, StructureClassesMap.forceArray(source.constructSignatures)));
        }
        if (source instanceof InterfaceDeclarationImpl) {
            target.extendsSequence.push(...TypeStructureClassesMap.cloneArray(source.extendsSequence));
        }
        else if (Array.isArray(source.extends)) {
            target.extends.push(...source.extends);
        }
        else if (source.extends !== undefined) {
            target.extends.push(source.extends);
        }
        if (source.getAccessors) {
            target.getAccessors.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.GetAccessor, StructureClassesMap.forceArray(source.getAccessors)));
        }
        if (source.indexSignatures) {
            target.indexSignatures.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.IndexSignature, StructureClassesMap.forceArray(source.indexSignatures)));
        }
        if (source.methods) {
            target.methods.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.MethodSignature, StructureClassesMap.forceArray(source.methods)));
        }
        if (source.properties) {
            target.properties.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.PropertySignature, StructureClassesMap.forceArray(source.properties)));
        }
        if (source.setAccessors) {
            target.setAccessors.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.SetAccessor, StructureClassesMap.forceArray(source.setAccessors)));
        }
    }
    /**
     * Create a `InterfaceDeclarationImpl` from a `InterfaceDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new InterfaceDeclarationImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    /** @internal */
    [GET_OUTER_TYPE]() {
        return this;
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        yield* this.extendsSequence;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.callSignatures = this.callSignatures;
        rv.constructSignatures = this.constructSignatures;
        rv.extends = this.extends.map((value) => {
            return StandardStructureBase[REPLACE_WRITER_WITH_STRING](value);
        });
        rv.getAccessors = this.getAccessors;
        rv.indexSignatures = this.indexSignatures;
        rv.kind = this.kind;
        rv.methods = this.methods;
        rv.properties = this.properties;
        rv.setAccessors = this.setAccessors;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.Interface, InterfaceDeclarationImpl);

//#region preamble
//#endregion preamble
const JSDocStructureBase = MultiMixinBuilder([StructureMixin], StandardStructureBase);
class JSDocImpl extends JSDocStructureBase {
    kind = StructureKind.JSDoc;
    /**
     * The description of the JS doc.
     * @remarks To force this to be multi-line, add a newline to the front of the string.
     */
    description = undefined;
    /** JS doc tags (ex. `&#64;param value - Some description.`). */
    tags = [];
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.description) {
            target.description = source.description;
        }
        if (source.tags) {
            target.tags.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.JSDocTag, StructureClassesMap.forceArray(source.tags)));
        }
    }
    /**
     * Create a `JSDocImpl` from a `JSDocStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new JSDocImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        if (this.description) {
            rv.description = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.description);
        }
        else {
            rv.description = undefined;
        }
        rv.kind = this.kind;
        rv.tags = this.tags;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.JSDoc, JSDocImpl);

//#region preamble
//#endregion preamble
const JSDocTagStructureBase = MultiMixinBuilder([StructureMixin], StandardStructureBase);
class JSDocTagImpl extends JSDocTagStructureBase {
    static #typeRE = /^\{([^}]+)\}\s?(.*)/;
    kind = StructureKind.JSDocTag;
    #defaultTextWriter = this.#unboundTextWriter.bind(this);
    #description;
    #text = this.#defaultTextWriter;
    #typeStructure = null;
    /** The name for the JS doc tag that comes after the "at" symbol. */
    tagName;
    constructor(tagName) {
        super();
        this.tagName = tagName;
        this.#description = "";
        this.setTypeAndDescription(null, "");
    }
    /** The text that follows the tag name. */
    get text() {
        return this.#text;
    }
    set text(value) {
        if (typeof value === "function") {
            this.#typeStructure = null;
            this.#description = "";
            this.#text = value;
            return;
        }
        if (typeof value === "undefined") {
            value = "";
        }
        const match = JSDocTagImpl.#typeRE.exec(value.trim());
        if (match && this.tagName !== "see") {
            try {
                const typeStructure = parseLiteralType(match[1]);
                this.setTypeAndDescription(typeStructure, match[2]);
                return;
            }
            catch (ex) {
                // fall through
            }
        }
        this.setTypeAndDescription(null, value);
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source instanceof JSDocTagImpl) {
            const typeAndDesc = source.getTypeAndDescription();
            if (typeAndDesc) {
                let typeStructure = typeAndDesc[0];
                if (typeStructure)
                    typeStructure = TypeStructureClassesMap.clone(typeStructure);
                target.setTypeAndDescription(typeStructure, typeAndDesc[1]);
            }
            else {
                target.text = source.text;
            }
        }
        else if (source.text) {
            target.text = source.text;
        }
        target.tagName = source.tagName;
    }
    /**
     * Create a `JSDocTagImpl` from a `JSDocTagStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new JSDocTagImpl(source.tagName);
        this[COPY_FIELDS](source, target);
        return target;
    }
    #unboundTextWriter(writer) {
        if (this.#typeStructure) {
            writer.write("{");
            this.#typeStructure.writerFunction(writer);
            writer.write("} ");
        }
        writer.write(this.#description);
    }
    /** Get the type structure and description of the tag. */
    getTypeAndDescription() {
        if (this.#text === this.#defaultTextWriter)
            return [this.#typeStructure, this.#description];
        return undefined;
    }
    /**
     * Set the type structure and description of the tag.
     * @param type - The type structure to use.
     * @param description - The text to write after the type structure.
     */
    setTypeAndDescription(type, description) {
        this.#text = this.#defaultTextWriter;
        this.#typeStructure = type;
        this.#description = description;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        if (this.text) {
            rv.text = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.text);
        }
        rv.tagName = this.tagName;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.JSDocTag, JSDocTagImpl);

//#region preamble
//#endregion preamble
const JsxAttributeStructureBase = MultiMixinBuilder([StructureMixin], StandardStructureBase);
class JsxAttributeImpl extends JsxAttributeStructureBase {
    kind = StructureKind.JsxAttribute;
    initializer = undefined;
    name;
    constructor(name) {
        super();
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.initializer) {
            target.initializer = source.initializer;
        }
        target.name = source.name;
    }
    /**
     * Create a `JsxAttributeImpl` from a `JsxAttributeStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new JsxAttributeImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        if (this.initializer) {
            rv.initializer = this.initializer;
        }
        else {
            rv.initializer = undefined;
        }
        rv.kind = this.kind;
        rv.name = this.name;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.JsxAttribute, JsxAttributeImpl);

//#region preamble
//#endregion preamble
const JsxElementStructureBase = MultiMixinBuilder([NamedNodeStructureMixin, StructureMixin], StandardStructureBase);
class JsxElementImpl extends JsxElementStructureBase {
    kind = StructureKind.JsxElement;
    attributes = [];
    bodyText = undefined;
    children = [];
    constructor(name) {
        super();
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.attributes) {
            target.attributes.push(...StructureClassesMap.cloneRequiredAndOptionalArray(source.attributes, StructureKind.JsxSpreadAttribute, StructureKind.JsxAttribute));
        }
        if (source.bodyText) {
            target.bodyText = source.bodyText;
        }
        if (source.children) {
            target.children.push(...StructureClassesMap.cloneRequiredAndOptionalArray(source.children, StructureKind.JsxSelfClosingElement, StructureKind.JsxElement));
        }
    }
    /**
     * Create a `JsxElementImpl` from a `JsxElementStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new JsxElementImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.attributes = this.attributes;
        if (this.bodyText) {
            rv.bodyText = this.bodyText;
        }
        else {
            rv.bodyText = undefined;
        }
        rv.children = this.children;
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.JsxElement, JsxElementImpl);

//#region preamble
//#endregion preamble
const JsxSelfClosingElementStructureBase = MultiMixinBuilder([NamedNodeStructureMixin, StructureMixin], StandardStructureBase);
class JsxSelfClosingElementImpl extends JsxSelfClosingElementStructureBase {
    kind = StructureKind.JsxSelfClosingElement;
    attributes = [];
    constructor(name) {
        super();
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.attributes) {
            target.attributes.push(...StructureClassesMap.cloneRequiredAndOptionalArray(source.attributes, StructureKind.JsxSpreadAttribute, StructureKind.JsxAttribute));
        }
    }
    /**
     * Create a `JsxSelfClosingElementImpl` from a `JsxSelfClosingElementStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new JsxSelfClosingElementImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.attributes = this.attributes;
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.JsxSelfClosingElement, JsxSelfClosingElementImpl);

//#region preamble
//#endregion preamble
const JsxSpreadAttributeStructureBase = MultiMixinBuilder([StructureMixin], StandardStructureBase);
class JsxSpreadAttributeImpl extends JsxSpreadAttributeStructureBase {
    kind = StructureKind.JsxSpreadAttribute;
    expression;
    constructor(expression) {
        super();
        this.expression = expression;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        target.expression = source.expression;
    }
    /**
     * Create a `JsxSpreadAttributeImpl` from a `JsxSpreadAttributeStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new JsxSpreadAttributeImpl(source.expression);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.expression = this.expression;
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.JsxSpreadAttribute, JsxSpreadAttributeImpl);

//#region preamble
//#endregion preamble
const MethodDeclarationStructureBase = MultiMixinBuilder([
    AsyncableNodeStructureMixin,
    GeneratorableNodeStructureMixin,
    OverrideableNodeStructureMixin,
    AbstractableNodeStructureMixin,
    DecoratableNodeStructureMixin,
    QuestionTokenableNodeStructureMixin,
    ScopedNodeStructureMixin,
    StatementedNodeStructureMixin,
    ParameteredNodeStructureMixin,
    ReturnTypedNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class MethodDeclarationImpl extends MethodDeclarationStructureBase {
    kind = StructureKind.Method;
    isStatic;
    overloads = [];
    constructor(isStatic, name) {
        super();
        this.isStatic = isStatic;
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.overloads) {
            target.overloads.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.MethodOverload, StructureClassesMap.forceArray(source.overloads)));
        }
    }
    /**
     * Create a `MethodDeclarationImpl` from a `MethodDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new MethodDeclarationImpl(source.isStatic ?? false, source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    static fromSignature(isStatic, signature) {
        const declaration = new MethodDeclarationImpl(isStatic, signature.name);
        declaration.docs.push(...StructureClassesMap.cloneArray(signature.docs));
        declaration.hasQuestionToken = signature.hasQuestionToken;
        declaration.leadingTrivia.push(...signature.leadingTrivia);
        declaration.parameters.push(...StructureClassesMap.cloneArray(signature.parameters));
        if (signature.returnTypeStructure) {
            declaration.returnTypeStructure = TypeStructureClassesMap.clone(signature.returnTypeStructure);
        }
        declaration.trailingTrivia.push(...signature.trailingTrivia);
        declaration.typeParameters.push(...StructureClassesMap.cloneArray(signature.typeParameters));
        return declaration;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.isStatic = this.isStatic;
        rv.kind = this.kind;
        rv.overloads = this.overloads;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.Method, MethodDeclarationImpl);

//#region preamble
//#endregion preamble
const MethodDeclarationOverloadStructureBase = MultiMixinBuilder([
    AsyncableNodeStructureMixin,
    GeneratorableNodeStructureMixin,
    OverrideableNodeStructureMixin,
    AbstractableNodeStructureMixin,
    QuestionTokenableNodeStructureMixin,
    ScopedNodeStructureMixin,
    ParameteredNodeStructureMixin,
    ReturnTypedNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class MethodDeclarationOverloadImpl extends MethodDeclarationOverloadStructureBase {
    kind = StructureKind.MethodOverload;
    isStatic;
    constructor(isStatic) {
        super();
        this.isStatic = isStatic;
    }
    /**
     * Create a `MethodDeclarationOverloadImpl` from a `MethodDeclarationOverloadStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new MethodDeclarationOverloadImpl(source.isStatic ?? false);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.isStatic = this.isStatic;
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.MethodOverload, MethodDeclarationOverloadImpl);

//#region preamble
//#endregion preamble
const MethodSignatureStructureBase = MultiMixinBuilder([
    QuestionTokenableNodeStructureMixin,
    ParameteredNodeStructureMixin,
    ReturnTypedNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class MethodSignatureImpl extends MethodSignatureStructureBase {
    kind = StructureKind.MethodSignature;
    constructor(name) {
        super();
        this.name = name;
    }
    /**
     * Create a `MethodSignatureImpl` from a `MethodSignatureStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new MethodSignatureImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.MethodSignature, MethodSignatureImpl);

//#region preamble
//#endregion preamble
const ModuleDeclarationStructureBase = MultiMixinBuilder([
    ExportableNodeStructureMixin,
    StatementedNodeStructureMixin,
    AmbientableNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class ModuleDeclarationImpl extends ModuleDeclarationStructureBase {
    kind = StructureKind.Module;
    /**
     * The module declaration kind.
     *
     * @remarks Defaults to "namespace".
     */
    declarationKind = undefined;
    constructor(name) {
        super();
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.declarationKind) {
            target.declarationKind = source.declarationKind;
        }
    }
    /**
     * Create a `ModuleDeclarationImpl` from a `ModuleDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ModuleDeclarationImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    /** @internal */
    [GET_OUTER_TYPE]() {
        return this;
    }
    toJSON() {
        const rv = super.toJSON();
        if (this.declarationKind) {
            rv.declarationKind = this.declarationKind;
        }
        else {
            rv.declarationKind = undefined;
        }
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.Module, ModuleDeclarationImpl);

//#region preamble
//#endregion preamble
const ParameterDeclarationStructureBase = MultiMixinBuilder([
    OverrideableNodeStructureMixin,
    ReadonlyableNodeStructureMixin,
    TypedNodeStructureMixin,
    InitializerExpressionableNodeStructureMixin,
    DecoratableNodeStructureMixin,
    QuestionTokenableNodeStructureMixin,
    ScopedNodeStructureMixin,
    NamedNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class ParameterDeclarationImpl extends ParameterDeclarationStructureBase {
    kind = StructureKind.Parameter;
    isRestParameter = false;
    constructor(name) {
        super();
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        target.isRestParameter = source.isRestParameter ?? false;
    }
    /**
     * Create a `ParameterDeclarationImpl` from a `ParameterDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ParameterDeclarationImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.isRestParameter = this.isRestParameter;
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.Parameter, ParameterDeclarationImpl);

//#region preamble
//#endregion preamble
const PropertyAssignmentStructureBase = MultiMixinBuilder([NamedNodeStructureMixin, StructureMixin], StandardStructureBase);
class PropertyAssignmentImpl extends PropertyAssignmentStructureBase {
    kind = StructureKind.PropertyAssignment;
    initializer;
    constructor(name, initializer) {
        super();
        this.initializer = initializer;
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        target.initializer = source.initializer;
    }
    /**
     * Create a `PropertyAssignmentImpl` from a `PropertyAssignmentStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new PropertyAssignmentImpl(source.name, source.initializer);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.initializer = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.initializer);
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.PropertyAssignment, PropertyAssignmentImpl);

//#region preamble
//#endregion preamble
const PropertyDeclarationStructureBase = MultiMixinBuilder([
    ExclamationTokenableNodeStructureMixin,
    OverrideableNodeStructureMixin,
    ReadonlyableNodeStructureMixin,
    TypedNodeStructureMixin,
    InitializerExpressionableNodeStructureMixin,
    AbstractableNodeStructureMixin,
    DecoratableNodeStructureMixin,
    QuestionTokenableNodeStructureMixin,
    ScopedNodeStructureMixin,
    AmbientableNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class PropertyDeclarationImpl extends PropertyDeclarationStructureBase {
    kind = StructureKind.Property;
    hasAccessorKeyword = false;
    isStatic;
    constructor(isStatic, name) {
        super();
        this.isStatic = isStatic;
        this.name = name;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        target.hasAccessorKeyword = source.hasAccessorKeyword ?? false;
    }
    /**
     * Create a `PropertyDeclarationImpl` from a `PropertyDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new PropertyDeclarationImpl(source.isStatic ?? false, source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    static fromSignature(isStatic, signature) {
        const declaration = new PropertyDeclarationImpl(isStatic, signature.name);
        declaration.docs.push(...StructureClassesMap.cloneArray(signature.docs));
        declaration.hasQuestionToken = signature.hasQuestionToken;
        declaration.isReadonly = signature.isReadonly;
        declaration.leadingTrivia.push(...signature.leadingTrivia);
        declaration.trailingTrivia.push(...signature.trailingTrivia);
        if (signature.typeStructure) {
            declaration.typeStructure = TypeStructureClassesMap.clone(signature.typeStructure);
        }
        return declaration;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.hasAccessorKeyword = this.hasAccessorKeyword;
        rv.isStatic = this.isStatic;
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.Property, PropertyDeclarationImpl);

//#region preamble
//#endregion preamble
const PropertySignatureStructureBase = MultiMixinBuilder([
    ReadonlyableNodeStructureMixin,
    TypedNodeStructureMixin,
    InitializerExpressionableNodeStructureMixin,
    QuestionTokenableNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class PropertySignatureImpl extends PropertySignatureStructureBase {
    kind = StructureKind.PropertySignature;
    constructor(name) {
        super();
        this.name = name;
    }
    /**
     * Create a `PropertySignatureImpl` from a `PropertySignatureStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new PropertySignatureImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.PropertySignature, PropertySignatureImpl);

//#region preamble
//#endregion preamble
const SetAccessorDeclarationStructureBase = MultiMixinBuilder([
    AbstractableNodeStructureMixin,
    DecoratableNodeStructureMixin,
    ScopedNodeStructureMixin,
    StatementedNodeStructureMixin,
    ParameteredNodeStructureMixin,
    ReturnTypedNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class SetAccessorDeclarationImpl extends SetAccessorDeclarationStructureBase {
    kind = StructureKind.SetAccessor;
    isStatic;
    constructor(isStatic, name, setterParameter) {
        super();
        this.isStatic = isStatic;
        this.name = name;
        this.parameters.push(setterParameter);
    }
    /**
     * Create a `SetAccessorDeclarationImpl` from a `SetAccessorDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const valueParam = new ParameterDeclarationImpl("value");
        const hasSourceParameter = source.parameters && source.parameters.length > 0;
        const target = new SetAccessorDeclarationImpl(source.isStatic ?? false, source.name, valueParam);
        this[COPY_FIELDS](source, target);
        if (hasSourceParameter) {
            // copy-fields included copying the existing parameter, so we have to drop our artificial one
            target.parameters.shift();
        }
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.isStatic = this.isStatic;
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.SetAccessor, SetAccessorDeclarationImpl);

//#region preamble
//#endregion preamble
const ShorthandPropertyAssignmentStructureBase = MultiMixinBuilder([NamedNodeStructureMixin, StructureMixin], StandardStructureBase);
class ShorthandPropertyAssignmentImpl extends ShorthandPropertyAssignmentStructureBase {
    kind = StructureKind.ShorthandPropertyAssignment;
    constructor(name) {
        super();
        this.name = name;
    }
    /**
     * Create a `ShorthandPropertyAssignmentImpl` from a `ShorthandPropertyAssignmentStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new ShorthandPropertyAssignmentImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.ShorthandPropertyAssignment, ShorthandPropertyAssignmentImpl);

//#region preamble
//#endregion preamble
const SourceFileStructureBase = MultiMixinBuilder([StatementedNodeStructureMixin, StructureMixin], StandardStructureBase);
class SourceFileImpl extends SourceFileStructureBase {
    kind = StructureKind.SourceFile;
    /**
     * Create a `SourceFileImpl` from a `SourceFileStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new SourceFileImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.SourceFile, SourceFileImpl);

//#region preamble
//#endregion preamble
const SpreadAssignmentStructureBase = MultiMixinBuilder([StructureMixin], StandardStructureBase);
class SpreadAssignmentImpl extends SpreadAssignmentStructureBase {
    kind = StructureKind.SpreadAssignment;
    expression;
    constructor(expression) {
        super();
        this.expression = expression;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        target.expression = source.expression;
    }
    /**
     * Create a `SpreadAssignmentImpl` from a `SpreadAssignmentStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new SpreadAssignmentImpl(source.expression);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.expression = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.expression);
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.SpreadAssignment, SpreadAssignmentImpl);

//#region preamble
//#endregion preamble
const TypeAliasDeclarationStructureBase = MultiMixinBuilder([
    ExportableNodeStructureMixin,
    AmbientableNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class TypeAliasDeclarationImpl extends TypeAliasDeclarationStructureBase {
    kind = StructureKind.TypeAlias;
    #typeAccessors;
    // overridden in constructor
    type = "";
    constructor(name, type) {
        super();
        // type is getting lost in ts-morph clone operations
        this.#typeAccessors = TypeAccessors.buildTypeAccessors(this, "type", "");
        this.name = name;
        if (typeof type === "object") {
            this.typeStructure = type;
        }
        else {
            this.type = type;
        }
    }
    get typeStructure() {
        return this.#typeAccessors.typeStructure;
    }
    set typeStructure(value) {
        this.#typeAccessors.typeStructure = value;
    }
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        const { typeStructure } = source;
        if (typeStructure) {
            target.typeStructure = TypeStructureClassesMap.clone(typeStructure);
        }
        else
            target.type = source.type;
    }
    /**
     * Create a `TypeAliasDeclarationImpl` from a `TypeAliasDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new TypeAliasDeclarationImpl(source.name, source.type);
        this[COPY_FIELDS](source, target);
        return target;
    }
    /** @internal */
    [GET_OUTER_TYPE]() {
        return this;
    }
    /** @internal */
    *[STRUCTURE_CHILDREN]() {
        yield* super[STRUCTURE_CHILDREN]();
        if (typeof this.typeStructure === "object")
            yield this.typeStructure;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        rv.type = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.type);
        return rv;
    }
}
StructureClassesMap.set(StructureKind.TypeAlias, TypeAliasDeclarationImpl);

//#region preamble
//#endregion preamble
const VariableDeclarationStructureBase = MultiMixinBuilder([
    ExclamationTokenableNodeStructureMixin,
    TypedNodeStructureMixin,
    InitializerExpressionableNodeStructureMixin,
    NamedNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class VariableDeclarationImpl extends VariableDeclarationStructureBase {
    kind = StructureKind.VariableDeclaration;
    constructor(name, typeStructure, initializer) {
        super();
        this.name = name;
        if (typeStructure !== undefined)
            this.typeStructure = typeStructure;
        if (initializer !== undefined)
            this.initializer = initializer;
    }
    /**
     * Create a `VariableDeclarationImpl` from a `VariableDeclarationStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new VariableDeclarationImpl(source.name);
        this[COPY_FIELDS](source, target);
        return target;
    }
    toJSON() {
        const rv = super.toJSON();
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.VariableDeclaration, VariableDeclarationImpl);

//#region preamble
//#endregion preamble
const VariableStatementStructureBase = MultiMixinBuilder([
    ExportableNodeStructureMixin,
    AmbientableNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
], StandardStructureBase);
class VariableStatementImpl extends VariableStatementStructureBase {
    kind = StructureKind.VariableStatement;
    declarationKind = undefined;
    declarations = [];
    /** @internal */
    static [COPY_FIELDS](source, target) {
        super[COPY_FIELDS](source, target);
        if (source.declarationKind) {
            target.declarationKind = source.declarationKind;
        }
        target.declarations.push(...StructureClassesMap.cloneArrayWithKind(StructureKind.VariableDeclaration, StructureClassesMap.forceArray(source.declarations)));
    }
    /**
     * Create a `VariableStatementImpl` from a `VariableStatementStructure`.
     * @param source - The structure to clone.
     */
    static clone(source) {
        const target = new VariableStatementImpl();
        this[COPY_FIELDS](source, target);
        return target;
    }
    /** @internal */
    [GET_OUTER_TYPE]() {
        return this;
    }
    toJSON() {
        const rv = super.toJSON();
        if (this.declarationKind) {
            rv.declarationKind = this.declarationKind;
        }
        else {
            rv.declarationKind = undefined;
        }
        rv.declarations = this.declarations;
        rv.kind = this.kind;
        return rv;
    }
}
StructureClassesMap.set(StructureKind.VariableStatement, VariableStatementImpl);

/**
 * This is a map for specifying statements across several class members for a single class field.
 *
 * For example, a field may require statements for:
 * - defining a getter and/or a setter
 * - initializing in a constructor
 * - implementing a .toJSON() method
 *
 * The field name specifies which field the statements are about.
 * The statement group specifies where the statements go (what method, or an initializer).
 *
 * Special field keys:
 * ClassFieldStatementsMap.FIELD_HEAD_SUPER_CALL:
 *   These statements will appear at the head of the statement block.
 * ClassFieldStatementsMap.FIELD_TAIL_FINAL_RETURN:
 *   These statements will appear at the tail of the statement block.
 *
 * Special statement group keys:
 * ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY:
 *   This represents an initializer for a property, or a value reference for a getter or setter.
 *   Field keys will have `get ` or `set ` stripped from them for this group key.
 *   Statement arrays for this group key should contain exactly one statement, and should be just a string.
 *
 * @example
 * ```typescript
 * map.set("foo", ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY, ['this.#foo.value']);
 * map.set("foo", "toJSON", ["rv.foo = this.foo;"]);
 * // ...
 * map.set(ClassFieldsStatementsMap.FIELD_HEAD_SUPER_CALL, "toJSON", ["const rv = super.toJSON();"]);
 * map.set(ClassFieldsStatementsMap.FIELD_TAIL_FINAL_RETURN, "toJSON", ["return rv;"]);
 *
 * Array.from(map.groupStatementsMap("toJSON")!.values())
 * // [["const rv = super.toJSON();"], ["rv.foo = this.foo;"], ["return rv;"]];
 * ```
 */
class ClassFieldStatementsMap {
    static normalizeKeys(fieldName, statementGroup) {
        if (statementGroup === ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY) {
            fieldName = fieldName.replace(/\b[gs]et /, "");
        }
        return [fieldName, statementGroup];
    }
    static #hashKey(fieldName, statementGroup) {
        return JSON.stringify({ fieldName, statementGroup });
    }
    static #parseKey(key) {
        return JSON.parse(key);
    }
    /** A special field name for the start of a function. */
    static FIELD_HEAD_SUPER_CALL = "(super call)";
    /** A special field name for the end of a function. */
    static FIELD_TAIL_FINAL_RETURN = "(final return)";
    static GROUP_INITIALIZER_OR_PROPERTY = "(initializer or property reference)";
    /** A convenience sorting function for fields. */
    static fieldComparator(a, b) {
        if (a === this.FIELD_HEAD_SUPER_CALL || b === this.FIELD_TAIL_FINAL_RETURN)
            return -1;
        if (a === this.FIELD_TAIL_FINAL_RETURN || b === this.FIELD_HEAD_SUPER_CALL)
            return 1;
        return a.localeCompare(b);
    }
    #map = new Map();
    #statementGroupMap = new Map();
    purposeKey;
    regionName;
    isBlockStatement = false;
    constructor(iterable) {
        if (iterable) {
            for (const [fieldName, statementGroup, statements] of iterable) {
                this.set(fieldName, statementGroup, statements);
            }
        }
    }
    /**
     * The number of elements in this collection.
     * @returns The element count.
     */
    get size() {
        return this.#map.size;
    }
    /**
     * Clear the collection.
     */
    clear() {
        this.#map.clear();
        this.#statementGroupMap.clear();
    }
    /**
     * Delete an element from the collection by the given key sequence.
     *
     * @param fieldName - The class field name for the statements.
     * @param statementGroup - The statement group owning the statements.
     * @returns True if we found the statements and deleted it.
     */
    delete(fieldName, statementGroup) {
        [fieldName, statementGroup] = ClassFieldStatementsMap.normalizeKeys(fieldName, statementGroup);
        const rv = this.#map.delete(ClassFieldStatementsMap.#hashKey(fieldName, statementGroup));
        this.#statementGroupMap.get(statementGroup)?.delete(fieldName);
        return rv;
    }
    /**
     * Yield the key-statements tuples of the collection.
     */
    *entries() {
        const iterator = this.#map.entries();
        for (const [hashed, statements] of iterator) {
            const { fieldName, statementGroup } = ClassFieldStatementsMap.#parseKey(hashed);
            yield [fieldName, statementGroup, statements];
        }
    }
    /**
     * Iterate over the keys and statementss.
     * @param __callback__ - A function to invoke for each iteration.
     * @param __thisArg__ -  statements to use as this when executing callback.
     */
    forEach(__callback__, __thisArg__) {
        this.#map.forEach((statements, hashed) => {
            const { fieldName, statementGroup } = ClassFieldStatementsMap.#parseKey(hashed);
            __callback__.apply(__thisArg__, [
                statements,
                fieldName,
                statementGroup,
                this,
            ]);
        });
    }
    /**
     * Get a statements for a key set.
     *
     * @param fieldName - The class field name for the statements.
     * @param statementGroup - The statement group owning the statements.
     * @returns The statements.  Undefined if it isn't in the collection.
     */
    get(fieldName, statementGroup) {
        [fieldName, statementGroup] = ClassFieldStatementsMap.normalizeKeys(fieldName, statementGroup);
        return this.#map.get(ClassFieldStatementsMap.#hashKey(fieldName, statementGroup));
    }
    /**
     * Report if the collection has a statements for a key set.
     *
     * @param fieldName - The class field name for the statements.
     * @param statementGroup - The statement group owning the statements.
     * @returns True if the key set refers to a statements in the collection.
     */
    has(fieldName, statementGroup) {
        [fieldName, statementGroup] = ClassFieldStatementsMap.normalizeKeys(fieldName, statementGroup);
        return this.#map.has(ClassFieldStatementsMap.#hashKey(fieldName, statementGroup));
    }
    /**
     * Yield the key sets of the collection.
     */
    *keys() {
        const iterator = this.#map.keys();
        for (const hashed of iterator) {
            const { fieldName, statementGroup } = ClassFieldStatementsMap.#parseKey(hashed);
            yield [fieldName, statementGroup];
        }
    }
    /**
     * Set a statements for a key set.
     *
     * @param fieldName - The class field name for the statements.
     * @param statementGroup - The statement group owning the statements.
     * @param statements - The statements.
     * @returns This collection.
     */
    set(fieldName, statementGroup, statements) {
        [fieldName, statementGroup] = ClassFieldStatementsMap.normalizeKeys(fieldName, statementGroup);
        this.#map.set(ClassFieldStatementsMap.#hashKey(fieldName, statementGroup), statements);
        let subMap = this.#statementGroupMap.get(statementGroup);
        if (!subMap) {
            subMap = new Map();
            this.#statementGroupMap.set(statementGroup, subMap);
        }
        subMap.set(fieldName, statements);
        return this;
    }
    /**
     * Yield the statementss of the collection.
     */
    values() {
        return this.#map.values();
    }
    [Symbol.iterator]() {
        return this.entries();
    }
    [Symbol.toStringTag] = "ClassFieldStatementsMap";
    groupKeys() {
        return Array.from(this.#statementGroupMap.keys());
    }
    /**
     * Get the current set of statements for each statement group, sorted by field name.
     * @param statementGroup - The statement group owning the statements.
     */
    groupStatementsMap(statementGroup) {
        const iterator = this.#statementGroupMap.get(statementGroup)?.entries();
        if (!iterator)
            return undefined;
        const entries = Array.from(iterator);
        entries.sort((a, b) => ClassFieldStatementsMap.fieldComparator(a[0], b[0]));
        //TODO: try wrapping all in one WriterFunction?  May impact initializers.
        if (this.isBlockStatement) {
            entries.unshift(["(isBlock head)", ["{"]]);
            entries.push(["(isBlock tail)", ["}"]]);
        }
        if (this.regionName) {
            entries.unshift(["(regionName head)", [`//#region ${this.regionName}`]]);
            entries.push(["(regionName tail)", [`//#endregion ${this.regionName}`]]);
        }
        return new Map(entries);
    }
}

class OrderedMap extends Map {
    sortEntries(comparator) {
        const entries = Array.from(this.entries());
        entries.sort(comparator);
        this.clear();
        for (const [key, value] of entries) {
            this.set(key, value);
        }
    }
}

var _a$2;
/**
 * A map for class methods, properties, accessors and a constructor.  This doesn't
 * replace `ClassDeclarationImpl`, rather, it _feeds_ `ClassDeclarationImpl`.
 *
 * @example
 *
 * const map = new ClassMembersMap;
 * const foo = new PropertyDeclarationImpl(false, "foo");
 * map.addMembers([foo]);
 * // ...
 * const classDecl = new ClassDeclarationImpl;
 * classDecl.name = "FooClass";
 * map.moveMembersToClass(classDecl);
 * // classDecl.properties === [foo];
 */
class ClassMembersMap extends OrderedMap {
    /**
     * Get a map key from a potential class member.
     * @param member - the class member
     */
    static keyFromMember(member) {
        if (member.kind === StructureKind.Constructor)
            return "constructor";
        return this.keyFromName(member.kind, member.isStatic, member.name);
    }
    /**
     * @param kind - the structure kind.
     * @param isStatic - true if the class member should be static.
     * @param name - the name of the class member.
     * @returns the map key to use.
     */
    static keyFromName(kind, isStatic, name) {
        if (kind === StructureKind.Constructor)
            return "constructor";
        let rv = "";
        if (isStatic)
            rv = "static ";
        if (kind === StructureKind.GetAccessor)
            rv += "get ";
        else if (kind === StructureKind.SetAccessor)
            rv += "set ";
        rv += name;
        return rv;
    }
    /**
     * Create a `ClassMembersMap` from a class declaration.
     * @param classDecl - the class declaration.
     * @returns the class members map.
     */
    static fromClassDeclaration(classDecl) {
        const map = new _a$2();
        const members = [
            ...classDecl.ctors,
            ...classDecl.getAccessors,
            ...classDecl.methods,
            ...classDecl.properties,
            ...classDecl.setAccessors,
        ];
        map.addMembers(members);
        return map;
    }
    /**
     * Creata an array of class members from an array of type members,
     * @param isStatic - true if the class members should be static, false if they should not be.
     * @param typeMembers - the type members to convert.
     * @param map - for defining which type member a class member comes from.
     */
    static convertTypeMembers(isStatic, typeMembers, map) {
        return typeMembers.map((typeMember) => _a$2.#convertTypeMemberToClassMember(isStatic, typeMember, map));
    }
    static #convertTypeMemberToClassMember(isStatic, typeMember, map) {
        let classMember;
        switch (typeMember.kind) {
            case StructureKind.GetAccessor: {
                classMember = StructureClassesMap.clone(typeMember);
                classMember.isStatic = isStatic;
                break;
            }
            case StructureKind.SetAccessor: {
                classMember = StructureClassesMap.clone(typeMember);
                classMember.isStatic = isStatic;
                break;
            }
            case StructureKind.MethodSignature:
                classMember = MethodDeclarationImpl.fromSignature(isStatic, typeMember);
                break;
            case StructureKind.PropertySignature:
                classMember = PropertyDeclarationImpl.fromSignature(isStatic, typeMember);
                break;
        }
        if (map)
            map.set(classMember, typeMember);
        return classMember;
    }
    /**
     * Add class members as values of this map, using standard keys.
     *
     * @param members - the class members to add.
     */
    addMembers(members) {
        members.forEach((member) => {
            this.set(_a$2.keyFromMember(member), member);
        });
    }
    /**
     * Get class members of a particular kind.
     *
     * @param kind - the structure kind to get.
     * @returns all current members of that kind.
     */
    arrayOfKind(kind) {
        let items = Array.from(this.values());
        items = items.filter((item) => item.kind === kind);
        return items;
    }
    /** Get a clone of this map. */
    clone() {
        const members = StructureClassesMap.cloneArray(Array.from(this.values()));
        const newMap = new _a$2();
        newMap.addMembers(members);
        return newMap;
    }
    /**
     * Convert get and/or set accessors to a property.  This may be lossy, but we try to be faithful.
     * @param isStatic - true if the property is static (and the accessors should be)
     * @param name - the property name
     */
    convertAccessorsToProperty(isStatic, name) {
        const getter = this.getAsKind(StructureKind.GetAccessor, isStatic, name);
        const setter = this.getAsKind(StructureKind.SetAccessor, isStatic, name);
        if (!getter && !setter) {
            throw new Error((isStatic ? "static " : "") + name + " accessors not found!");
        }
        if (getter?.decorators.length ?? setter?.decorators.length) {
            throw new Error("accessors have decorators, converting to property decorators is not yet supported");
        }
        const prop = new PropertyDeclarationImpl(isStatic, getter?.name ?? setter.name);
        // This is a merge operation: prefer getter fields over setter fields
        const docs = getter?.docs ?? setter.docs;
        if (docs) {
            prop.docs.push(...StructureClassesMap.cloneArray(docs));
        }
        prop.leadingTrivia.push(...(getter?.leadingTrivia ?? setter.leadingTrivia));
        prop.scope = getter?.scope ?? setter?.scope;
        prop.trailingTrivia.push(...(getter?.leadingTrivia ?? setter.leadingTrivia));
        if (getter?.returnTypeStructure) {
            prop.typeStructure = TypeStructureClassesMap.clone(getter.returnTypeStructure);
        }
        else if (setter) {
            const setterParam = setter.parameters[0];
            if (setterParam.typeStructure) {
                prop.typeStructure = TypeStructureClassesMap.clone(setterParam.typeStructure);
            }
        }
        this.addMembers([prop]);
        if (getter) {
            this.delete(_a$2.keyFromMember(getter));
        }
        if (setter) {
            this.delete(_a$2.keyFromMember(setter));
        }
    }
    /**
     * Convert a property to get and/or set accessors.  This may be lossy, but we try to be faithful.
     * @param isStatic - true if the property is static (and the accessors should be)
     * @param name - the property name
     * @param toGetter - true if the caller wants a getter
     * @param toSetter - true if the caller wants a setter
     */
    convertPropertyToAccessors(isStatic, name, toGetter, toSetter) {
        if (!toGetter && !toSetter)
            throw new Error("You must request either a get accessor or a set accessor!");
        const prop = this.getAsKind(StructureKind.Property, isStatic, name);
        if (!prop) {
            throw new Error((isStatic ? "static " : "") + name + " property not found!");
        }
        if (prop.decorators.length) {
            throw new Error("property has decorators, converting to accessor decorators is not yet supported");
        }
        if (toGetter) {
            const getter = new GetAccessorDeclarationImpl(prop.isStatic, prop.name, prop.typeStructure);
            if (prop.docs) {
                getter.docs.push(...StructureClassesMap.cloneArray(prop.docs));
            }
            if (prop.isAbstract) {
                getter.isAbstract = true;
            }
            getter.leadingTrivia.push(...prop.leadingTrivia);
            getter.scope = prop.scope;
            getter.trailingTrivia.push(...prop.trailingTrivia);
            this.addMembers([getter]);
        }
        if (toSetter) {
            const param = new ParameterDeclarationImpl("value");
            if (prop.typeStructure)
                param.typeStructure = TypeStructureClassesMap.clone(prop.typeStructure);
            const setter = new SetAccessorDeclarationImpl(prop.isStatic, prop.name, param);
            if (prop.docs && !toGetter) {
                setter.docs.push(...StructureClassesMap.cloneArray(prop.docs));
            }
            if (prop.isAbstract) {
                setter.isAbstract = true;
            }
            setter.leadingTrivia.push(...prop.leadingTrivia);
            setter.scope = prop.scope;
            setter.trailingTrivia.push(...prop.trailingTrivia);
            this.addMembers([setter]);
        }
        this.delete(_a$2.keyFromMember(prop));
    }
    /**
     * A typed call to `this.get()` for a given kind.
     * @param kind - the structure kind.
     * @param isStatic - true if the member is static.
     * @param name - the name of the member.
     * @returns - the class member, as the right type, or undefined if the wrong type.
     *
     * @see `ClassMembersMap::keyFromName`
     */
    getAsKind(kind, isStatic, name) {
        const key = _a$2.keyFromName(kind, isStatic, name);
        const rv = this.get(key);
        if (rv?.kind === kind)
            return rv;
        return undefined;
    }
    /**
     * Move class members from this map to a class declaration, and clear this map.
     * @param classSettings - a dictionary of optional `ClassDeclarationStructure` properties which this cannot otherwise cover.
     * @returns the new class declaration.
     */
    moveMembersToClass(classDecl) {
        this.#validateSettersHaveOneArgumentEach();
        this.forEach((member) => this.#moveMemberToClass(classDecl, member));
        this.clear();
        return classDecl;
    }
    #moveMemberToClass(classDecl, member) {
        if (member.kind !== StructureKind.Constructor && member.isAbstract)
            classDecl.isAbstract = true;
        switch (member.kind) {
            case StructureKind.Constructor:
                classDecl.ctors.push(member);
                return;
            case StructureKind.Property:
                classDecl.properties.push(member);
                return;
            case StructureKind.GetAccessor:
                classDecl.getAccessors.push(member);
                return;
            case StructureKind.SetAccessor:
                classDecl.setAccessors.push(member);
                return;
            case StructureKind.Method:
                classDecl.methods.push(member);
                return;
            default:
                throw new Error("unreachable");
        }
    }
    /**
     * Move statements from a sequence of statement maps to the class members.
     * @param statementsMaps - the statements to apply to each member, ordered by purpose.
     */
    moveStatementsToMembers(statementsMaps) {
        this.#validateSettersHaveOneArgumentEach();
        this.forEach((member) => this.#moveStatementToMember(member, statementsMaps));
    }
    #moveStatementToMember(member, statementsMaps) {
        switch (member.kind) {
            case StructureKind.Constructor:
                statementsMaps.forEach((map) => this.#addStatementsToConstructor(member, map));
                return;
            case StructureKind.Property:
                statementsMaps.forEach((map) => this.#addPropertyInitializer(member, map));
                return;
            case StructureKind.GetAccessor:
                statementsMaps.forEach((map) => this.#addStatementsToGetter(member, map));
                return;
            case StructureKind.SetAccessor:
                statementsMaps.forEach((map) => this.#addStatementsToSetter(member, map));
                return;
            case StructureKind.Method:
                statementsMaps.forEach((map) => this.#addStatementsToMethod(member, map));
                return;
            default:
                throw new Error("unreachable");
        }
    }
    #validateSettersHaveOneArgumentEach() {
        const setters = this.arrayOfKind(StructureKind.SetAccessor);
        const missedNames = [];
        setters.forEach((setter) => {
            if (setter.parameters.length !== 1) {
                missedNames.push(setter.name);
            }
        });
        if (missedNames.length > 0) {
            throw new Error("The following setters do not have exactly one parameter: " +
                missedNames.join(", "));
        }
    }
    #addStatementsToConstructor(member, statementsMap) {
        const statementsDictionary = statementsMap.groupStatementsMap(_a$2.keyFromMember(member));
        if (statementsDictionary) {
            const statements = Array.from(statementsDictionary.values());
            member.statements.push(...statements.flat());
        }
    }
    #addPropertyInitializer(member, statementsMap) {
        if (member.isAbstract)
            return;
        const statementsDictionary = statementsMap.groupStatementsMap(ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY);
        if (!statementsDictionary) {
            return;
        }
        const initializer = statementsDictionary.get(_a$2.keyFromMember(member));
        if (!initializer)
            return;
        if (initializer.length === 1 && typeof initializer[0] !== "object") {
            member.initializer = initializer[0];
            return;
        }
        throw new Error("initializer cannot be more than one statement for property " +
            member.name);
    }
    #addStatementsToGetter(member, statementsMap) {
        if (member.isAbstract)
            return;
        const groupName = _a$2.keyFromMember(member);
        let statementsDictionary = statementsMap.groupStatementsMap(ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY);
        if (statementsDictionary) {
            const initializer = statementsDictionary.get(groupName.replace("get ", ""));
            if (initializer && initializer.length > 0) {
                member.statements.push(`return ${initializer.join(" ")};`);
                return;
            }
        }
        statementsDictionary = statementsMap.groupStatementsMap(groupName);
        if (statementsDictionary) {
            const statementsArray = Array.from(statementsDictionary.values()).flat();
            member.statements.push(...statementsArray);
        }
    }
    #addStatementsToSetter(member, statementsMap) {
        if (member.isAbstract)
            return;
        const groupName = _a$2.keyFromMember(member);
        let statementsDictionary = statementsMap.groupStatementsMap(ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY);
        if (statementsDictionary) {
            const initializer = statementsDictionary.get(groupName.replace("set ", ""));
            if (initializer && initializer.length > 0) {
                member.statements.push(`${initializer[0]} = ${member.parameters[0].name};`);
                return;
            }
        }
        statementsDictionary = statementsMap.groupStatementsMap(groupName);
        if (statementsDictionary) {
            const statementsArray = Array.from(statementsDictionary.values()).flat();
            member.statements.push(...statementsArray);
        }
    }
    #addStatementsToMethod(member, statementsMap) {
        if (member.isAbstract)
            return;
        const groupName = _a$2.keyFromMember(member);
        const statementsDictionary = statementsMap.groupStatementsMap(groupName);
        if (statementsDictionary) {
            const statements = Array.from(statementsDictionary.values());
            member.statements.push(...statements.flat());
        }
    }
    toJSON() {
        return Array.from(this.values());
    }
}
_a$2 = ClassMembersMap;

// #region preamble
// #endregion preamble
/**
 * This manages export declarations and specifiers, for including in a source file.
 *
 * @example
 * ```typescript
 * publicExports.addExports({
 *   pathToExportedModule: path.join(distDir, "source/toolbox/ExportManager.ts"),
 *   exportNames: ["ExportManager"],
 *   isDefaultExport: true,
 *   isType: false,
 * });
 * // ...
 * sourceFile.statements.push(...publicExports.getDeclarations());
 * ```
 */
class ExportManager {
    static #compareDeclarations(a, b) {
        return a[0].localeCompare(b[0]);
    }
    static #compareSpecifiers(a, b) {
        return a.name.localeCompare(b.name);
    }
    /** Where the file will live on the file system. */
    absolutePathToExportFile;
    #pathToDeclarationMap = new DefaultMap();
    #declarationToNamesMap = new DefaultWeakMap();
    /**
     * @param absolutePathToExportFile - Where the file will live on the file system.
     */
    constructor(absolutePathToExportFile) {
        this.absolutePathToExportFile = absolutePathToExportFile;
    }
    /**
     * @param context - a description of the exports to add.
     */
    addExports(context) {
        const { pathToExportedModule, exportNames, isDefaultExport, isType } = context;
        if (!pathToExportedModule.endsWith(".ts"))
            throw new Error("path to module must end with .ts");
        if (isDefaultExport && exportNames.length !== 1) {
            throw new Error("at most one default export name");
        }
        const declaration = this.#pathToDeclarationMap.getDefault(pathToExportedModule, () => this.#buildDeclaration(pathToExportedModule));
        if (!isType && declaration.isTypeOnly) {
            declaration.namedExports.forEach((specifier) => {
                specifier.isTypeOnly = true;
            });
            declaration.isTypeOnly = false;
        }
        const specifiers = [];
        const namesMap = this.#declarationToNamesMap.getDefault(declaration, () => new Map());
        exportNames.forEach((exportName) => {
            let specifier = namesMap.get(exportName);
            if (specifier) {
                if (specifier.isTypeOnly && !isType) {
                    specifier.isTypeOnly = false;
                }
            }
            else {
                specifier = new ExportSpecifierImpl(exportName);
                if (isType && !declaration.isTypeOnly)
                    specifier.isTypeOnly = true;
                namesMap.set(exportName, specifier);
                specifiers.push(specifier);
            }
        });
        if (isDefaultExport) {
            specifiers[0].name = "default";
            specifiers[0].alias = exportNames[0];
        }
        declaration.namedExports.push(...specifiers);
    }
    #buildDeclaration(pathToExportedModule) {
        const decl = new ExportDeclarationImpl();
        decl.moduleSpecifier = path.relative(path.dirname(this.absolutePathToExportFile), pathToExportedModule.replace(/(\.d)?\.(m?)ts$/, ".$2js"));
        if (!decl.moduleSpecifier.startsWith("../"))
            decl.moduleSpecifier = "./" + decl.moduleSpecifier;
        decl.isTypeOnly = true;
        return decl;
    }
    /** Get the export declarations, sorted by path to file, then internally by specified export values. */
    getDeclarations() {
        const declarationEntries = Array.from(this.#pathToDeclarationMap.entries());
        declarationEntries.sort(ExportManager.#compareDeclarations);
        const declarations = declarationEntries.map((entry) => entry[1]);
        declarations.forEach((decl) => {
            decl.namedExports.sort(ExportManager.#compareSpecifiers);
        });
        return declarations;
    }
}

/*
export function forEachStructureChild<TStructure>(
  structure: Structures | ReadonlyArray<Structures>,
  callback: (child: Structures) => TStructure | void
): TStructure | undefined
*/
/**
 * Iterates over the children of a structure (or type structure), or the elements of an array of structures and type structures.
 * @param structureOrArray - Structure or array of structures to iterate over.
 * @param callback - Callback to do on each structure, until the callback returns a truthy result.
 * @returns the first truthy result from the callback.
 *
 * @see {@link https://ts-morph.com/manipulation/structures#codeforeachstructurechildcode}
 */
function forEachAugmentedStructureChild(structureOrArray, callback) {
    if (Array.isArray(structureOrArray)) {
        for (const element of structureOrArray) {
            const rv = callback(element);
            if (rv)
                return rv;
        }
        return;
    }
    const structureOrType = structureOrArray;
    if (structureOrType instanceof StandardStructureBase) {
        const rv = forEachStructureChild(structureOrType, callback);
        if (rv)
            return rv;
    }
    const iterator = structureOrType[STRUCTURE_CHILDREN]();
    for (const child of iterator) {
        const rv = callback(child);
        if (rv)
            return rv;
    }
    return undefined;
}

/**
 * This manages import declarations and specifiers, for including in a source file.
 *
 * @example
 * ```typescript
 * importsManager.addImports({
 *   pathToImportedModule: "ts-morph",
 *   isPackageImport: true,
 *   importNames: ["Structure", "StructureKind"],
 *   isDefaultImport: false,
 *   isTypeOnly: true
 * });
 * // ...
 * sourceFile.statements.unshift(...importsManager.getDeclarations());
 * ```
 */
class ImportManager {
    /** Build an ImportManager from a source file. */
    static fromSourceFile(absolutePathToModule, sourceFile) {
        const manager = new ImportManager(absolutePathToModule);
        for (const statement of sourceFile.statements) {
            if (typeof statement !== "object")
                continue;
            if (statement.kind === StructureKind.ImportDeclaration) {
                manager.addFromDeclaration(statement);
            }
        }
        return manager;
    }
    static #compareDeclarations(a, b) {
        return a[0].localeCompare(b[0]);
    }
    static #compareSpecifiers(a, b) {
        return a.name.localeCompare(b.name);
    }
    static #separateNamedImportDeclByType(decl) {
        if (decl.isTypeOnly)
            return [ImportDeclarationImpl.clone(decl)];
        let foundNonTypedImports = Boolean(decl.defaultImport), foundTypedImports = false;
        for (const namedImport of decl.namedImports) {
            if (namedImport.isTypeOnly)
                foundTypedImports = true;
            else
                foundNonTypedImports = true;
        }
        if (!foundTypedImports) {
            return [ImportDeclarationImpl.clone(decl)];
        }
        if (!foundNonTypedImports) {
            decl = ImportDeclarationImpl.clone(decl);
            decl.isTypeOnly = true;
            for (const namedImport of decl.namedImports) {
                namedImport.isTypeOnly = false;
            }
            return [decl];
        }
        return [
            ImportDeclarationImpl.clone(decl, "excludeTypes"),
            ImportDeclarationImpl.clone(decl, "typesOnly"),
        ];
    }
    /** Where the file will live on the file system. */
    absolutePathToModule;
    /** key: pathToImportedModule */
    #declarationsMap = new Map();
    /** key: an imported field */
    #knownSpecifiersMap = new Map();
    /** key: an imported field */
    #importedKeyToDeclMap = new Map();
    /**
     * @param absolutePathToModule - Where the file will live on the file system.
     */
    constructor(absolutePathToModule) {
        if (!absolutePathToModule.endsWith(".ts")) {
            throw new Error("path to module must end with .ts");
        }
        if (!path.isAbsolute(absolutePathToModule))
            throw new Error("path to module must be absolute");
        this.absolutePathToModule = path.normalize(absolutePathToModule);
    }
    /** Add imports from an existing import declaration. */
    addFromDeclaration(declStructure) {
        if (declStructure.defaultImport &&
            this.#importedKeyToDeclMap.has(declStructure.defaultImport))
            throw new Error(`default import "${declStructure.defaultImport}" is already in the manager`);
        const alreadyDefinedNames = [];
        if (typeof declStructure.namedImports === "object") {
            for (let specifier of declStructure.namedImports) {
                if (typeof specifier === "function")
                    throw new Error("writer functions not supported in declStructure.namedImports");
                if (typeof specifier === "object") {
                    if (specifier.alias) {
                        // FIXME: there's no real reason we can't support them.
                        throw new Error("aliases not supported");
                    }
                    specifier = specifier.name;
                }
                if (this.#importedKeyToDeclMap.has(specifier)) {
                    alreadyDefinedNames.push(specifier);
                }
            }
        }
        else if (declStructure.namedImports !== undefined) {
            throw new Error("writer functions for named imports not supported");
        }
        if (alreadyDefinedNames.length > 0) {
            throw new Error("These names are already in the manager: " +
                JSON.stringify(alreadyDefinedNames));
        }
        const isPackageImport = !/^\.\.?\//.test(declStructure.moduleSpecifier);
        let { moduleSpecifier } = declStructure;
        if (!isPackageImport) {
            moduleSpecifier = path.normalize(path.join(this.absolutePathToModule, "..", moduleSpecifier));
        }
        if (declStructure.defaultImport) {
            this.#addImports({
                pathToImportedModule: moduleSpecifier,
                isPackageImport,
                importNames: [declStructure.defaultImport],
                isDefaultImport: true,
                isTypeOnly: false,
            });
        }
        const nonTypesContext = {
            pathToImportedModule: moduleSpecifier,
            isPackageImport,
            importNames: [],
            isDefaultImport: false,
            isTypeOnly: false,
        };
        const typesContext = {
            pathToImportedModule: moduleSpecifier,
            isPackageImport,
            importNames: [],
            isDefaultImport: false,
            isTypeOnly: true,
        };
        if (declStructure.namedImports) {
            for (const specifierRaw of declStructure.namedImports) {
                let specifier = specifierRaw;
                let contextToUse = nonTypesContext;
                if (typeof specifier === "object" && specifier.isTypeOnly) {
                    contextToUse = typesContext;
                }
                if (typeof specifier === "object")
                    specifier = specifier.name;
                contextToUse.importNames.push(specifier);
            }
        }
        if (declStructure.isTypeOnly)
            nonTypesContext.isTypeOnly = true;
        if (nonTypesContext.importNames.length > 0) {
            this.#addImports(nonTypesContext);
        }
        if (typesContext.importNames.length > 0) {
            this.#addImports(typesContext);
        }
    }
    /**
     * @param context - a description of the imports to add.
     */
    addImports(context) {
        const { isPackageImport, isDefaultImport, importNames } = context;
        let { pathToImportedModule } = context;
        pathToImportedModule = path.normalize(pathToImportedModule.replace(/(\.d)?\.(m?)ts$/, ".$2js"));
        if (!isPackageImport) {
            if (!path.isAbsolute(pathToImportedModule)) {
                throw new Error("path to module must be absolute, or use isPackageImport: true to specify package import");
            }
            pathToImportedModule = path.relative(path.dirname(this.absolutePathToModule), pathToImportedModule);
            if (!pathToImportedModule.startsWith("../"))
                pathToImportedModule = "./" + pathToImportedModule;
        }
        const alreadyDefined = [];
        for (const name of context.importNames) {
            const decl = this.#importedKeyToDeclMap.get(name);
            if (decl && decl.moduleSpecifier !== pathToImportedModule) {
                alreadyDefined.push([name, decl.moduleSpecifier]);
            }
        }
        if (alreadyDefined.length) {
            throw new Error(`These names are already in the manager in other declarations: ${JSON.stringify(alreadyDefined)}, for pathToImportedModule "${pathToImportedModule}"`);
        }
        if (isDefaultImport) {
            const importDecl = this.#declarationsMap.get(pathToImportedModule);
            if (importDecl?.defaultImport) {
                throw new Error("You already have a default import.");
            }
            if (importNames.length !== 1) {
                throw new Error("There must be one import name for a default import!");
            }
        }
        this.#addImports(context);
    }
    // If you've reached this, we should've passed all error handling.
    #addImports(context) {
        const { isPackageImport, isDefaultImport, isTypeOnly, importNames } = context;
        let { pathToImportedModule } = context;
        pathToImportedModule = path.normalize(pathToImportedModule.replace(/(\.d)?\.(m?)ts$/, ".$2js"));
        if (!isPackageImport) {
            pathToImportedModule = path.relative(path.dirname(this.absolutePathToModule), pathToImportedModule);
            if (!pathToImportedModule.startsWith("../"))
                pathToImportedModule = "./" + pathToImportedModule;
        }
        let importDecl = this.#declarationsMap.get(pathToImportedModule);
        if (!importDecl) {
            importDecl = new ImportDeclarationImpl(pathToImportedModule);
            importDecl.isTypeOnly = true;
            this.#declarationsMap.set(pathToImportedModule, importDecl);
        }
        if (isDefaultImport) {
            this.#moveTypeOnlyToSpecifiers(importDecl);
            importDecl.defaultImport = importNames[0];
        }
        else {
            if (!isTypeOnly) {
                this.#moveTypeOnlyToSpecifiers(importDecl);
            }
            for (const nameToImport of importNames) {
                let specifier = this.#knownSpecifiersMap.get(nameToImport);
                if (specifier) {
                    if (!isTypeOnly)
                        specifier.isTypeOnly = false;
                    continue;
                }
                specifier = new ImportSpecifierImpl(nameToImport);
                if (isTypeOnly && !importDecl.isTypeOnly)
                    specifier.isTypeOnly = isTypeOnly;
                importDecl.namedImports.push(specifier);
                this.#knownSpecifiersMap.set(nameToImport, specifier);
            }
        }
        for (const name of context.importNames) {
            this.#importedKeyToDeclMap.set(name, importDecl);
        }
    }
    #moveTypeOnlyToSpecifiers(importDecl) {
        if (!importDecl.isTypeOnly)
            return;
        importDecl.namedImports.forEach((namedImport) => {
            namedImport.isTypeOnly = true;
        });
        importDecl.isTypeOnly = false;
    }
    /**
     * Get a map of all imported names.  Each key will have its own metadata,
     * which excludes information about other names.
     */
    getAllNamesMap() {
        const entries = [];
        for (const key of this.#importedKeyToDeclMap.keys()) {
            entries.push([key, this.getNameContext(key)]);
        }
        return new Map(entries);
    }
    /** Get the import declarations, sorted by path to file, then internally by specified import values. */
    getDeclarations(separateTypeOnlyDeclarations = false) {
        const entries = Array.from(this.#declarationsMap);
        entries.sort(ImportManager.#compareDeclarations);
        let decls = entries.map((entry) => entry[1]);
        decls.forEach((decl) => {
            decl.namedImports.sort(ImportManager.#compareSpecifiers);
        });
        if (separateTypeOnlyDeclarations) {
            decls = decls.map(ImportManager.#separateNamedImportDeclByType).flat();
        }
        return decls;
    }
    /** Get contextual information about an existing name. */
    getNameContext(name) {
        const decl = this.#importedKeyToDeclMap.get(name);
        if (!decl)
            return undefined;
        const isPackageImport = !/^\.\.?\//.test(decl.moduleSpecifier);
        if (decl.defaultImport === name) {
            return {
                pathToImportedModule: decl.moduleSpecifier,
                isPackageImport,
                importNames: [name],
                isDefaultImport: true,
                isTypeOnly: false,
            };
        }
        const specifier = this.#knownSpecifiersMap.get(name);
        return {
            pathToImportedModule: decl.moduleSpecifier,
            isPackageImport,
            importNames: [name],
            isDefaultImport: false,
            isTypeOnly: specifier.isTypeOnly,
        };
    }
    /**
     * Remove a key from its import declaration.
     *
     * @returns `true` if this deleted a key, `false` otherwise.
     */
    removeImportName(name) {
        const decl = this.#importedKeyToDeclMap.get(name);
        if (!decl)
            return false;
        if (decl.defaultImport === name) {
            decl.defaultImport = undefined;
        }
        else {
            const specifier = this.#knownSpecifiersMap.get(name);
            const index = decl.namedImports.indexOf(specifier);
            if (index === -1)
                return false;
            decl.namedImports.splice(index, 1);
        }
        this.#knownSpecifiersMap.delete(name);
        this.#importedKeyToDeclMap.delete(name);
        if (decl.defaultImport === undefined && decl.namedImports.length === 0) {
            this.#declarationsMap.delete(decl.moduleSpecifier);
        }
        return true;
    }
}

var _a$1;
/**
 * A map for members of `InterfaceDeclarationImpl` and `MemberedObjectTypeStructureImpl`.  This
 * doesn't replace the structures, rather it _feeds_ them.
 *
 * @example
 *
 * const map = new TypeMembersMap;
 * const foo = new PropertySignatureImpl(false, "foo");
 * map.addMembers([foo]);
 * // ...
 * const interfaceDecl = new InterfaceDeclarationImpl("FooInterface");
 * map.moveMembersToType(interfaceDecl);
 * // interfaceDecl.properties === [foo];
 */
class TypeMembersMap extends OrderedMap {
    static #uniqueKey = new WeakMap();
    static #uniqueKeyCounter = 0;
    /**
     * Get a map key from a potential type member.
     * @param member - the type member
     */
    static keyFromMember(member) {
        let key = _a$1.#uniqueKey.get(member);
        if (key)
            return key;
        key = _a$1.#keyFromMember(member);
        _a$1.#uniqueKey.set(member, key);
        return key;
    }
    static #keyFromMember(member) {
        if (member.kind === StructureKind.ConstructSignature)
            return "constructor";
        if (member.kind === StructureKind.IndexSignature)
            return `(index ${_a$1.#uniqueKeyCounter++})`;
        if (member.kind === StructureKind.CallSignature)
            return `(callsignature ${_a$1.#uniqueKeyCounter++})`;
        return this.keyFromName(member.kind, member.name);
    }
    /**
     * @param kind - the structure kind.
     * @param name - the name of the type member.
     * @returns the map key to use.
     */
    static keyFromName(kind, name) {
        let rv = "";
        if (kind === StructureKind.GetAccessor)
            rv += "get ";
        else if (kind === StructureKind.SetAccessor)
            rv += "set ";
        rv += name;
        return rv;
    }
    /**
     * Create a `TypeMembersMap` from an interface or membered object.
     * @param membered - the membered object.
     * @returns the type members map.
     */
    static fromMemberedObject(membered) {
        const map = new _a$1();
        const members = [
            ...membered.callSignatures,
            ...membered.constructSignatures,
            ...membered.getAccessors,
            ...membered.indexSignatures,
            ...membered.methods,
            ...membered.properties,
            ...membered.setAccessors,
        ];
        map.addMembers(members);
        return map;
    }
    static #convertParameterFromTypeToImpl(source) {
        const impl = new ParameterDeclarationImpl(source.name);
        if (source.typeStructure)
            impl.typeStructure = TypeStructureClassesMap.clone(source.typeStructure);
        return impl;
    }
    /**
     * Add type members as values of this map, using standard keys.
     *
     * @param members - the type members to add.
     */
    addMembers(members) {
        members.forEach((member) => {
            this.set(_a$1.keyFromMember(member), member);
        });
    }
    /**
     * Get type members of a particular kind.
     *
     * @param kind - the structure kind to get.
     * @returns all current members of that kind.
     */
    arrayOfKind(kind) {
        let items = Array.from(this.values());
        items = items.filter((item) => item.kind === kind);
        return items;
    }
    /** Get a clone of this map. */
    clone() {
        const members = StructureClassesMap.cloneArray(Array.from(this.values()));
        const newMap = new _a$1();
        newMap.addMembers(members);
        return newMap;
    }
    /**
     * Convert get and/or set accessors to a property.  This may be lossy, but we try to be faithful.
     * @param name - the property name
     */
    convertAccessorsToProperty(name) {
        const getter = this.getAsKind(StructureKind.GetAccessor, name);
        const setter = this.getAsKind(StructureKind.SetAccessor, name);
        if (!getter && !setter) {
            throw new Error(name + " accessors not found!");
        }
        const prop = new PropertySignatureImpl(getter?.name ?? setter.name);
        // This is a merge operation: prefer getter fields over setter fields
        const docs = getter?.docs ?? setter.docs;
        if (docs) {
            prop.docs.push(...StructureClassesMap.cloneArray(docs));
        }
        prop.leadingTrivia.push(...(getter?.leadingTrivia ?? setter.leadingTrivia));
        prop.trailingTrivia.push(...(getter?.leadingTrivia ?? setter.leadingTrivia));
        if (getter?.returnTypeStructure) {
            prop.typeStructure = TypeStructureClassesMap.clone(getter.returnTypeStructure);
        }
        else if (setter) {
            const setterParam = setter.parameters[0];
            if (setterParam.typeStructure) {
                prop.typeStructure = TypeStructureClassesMap.clone(setterParam.typeStructure);
            }
        }
        this.addMembers([prop]);
        if (getter) {
            this.delete(_a$1.keyFromMember(getter));
        }
        if (setter) {
            this.delete(_a$1.keyFromMember(setter));
        }
    }
    /**
     * Convert a property signature to get and/or set accessors.  This may be lossy, but we try to be faithful.
     * @param name - the property name
     * @param toGetter - true if the caller wants a getter
     * @param toSetter - true if the caller wants a setter
     */
    convertPropertyToAccessors(name, toGetter, toSetter) {
        if (!toGetter && !toSetter)
            throw new Error("You must request either a get accessor or a set accessor!");
        const prop = this.getAsKind(StructureKind.PropertySignature, name);
        if (!prop) {
            throw new Error(name + " property not found!");
        }
        if (toGetter) {
            const getter = new GetAccessorDeclarationImpl(false, prop.name, prop.typeStructure);
            if (prop.docs) {
                getter.docs.push(...StructureClassesMap.cloneArray(prop.docs));
            }
            getter.leadingTrivia.push(...prop.leadingTrivia);
            getter.trailingTrivia.push(...prop.trailingTrivia);
            if (prop.hasQuestionToken && getter.returnTypeStructure) {
                getter.returnTypeStructure = _a$1.#getUnionWithUndefined(getter.returnTypeStructure);
            }
            this.addMembers([getter]);
        }
        if (toSetter) {
            const param = new ParameterDeclarationImpl("value");
            if (prop.typeStructure)
                param.typeStructure = TypeStructureClassesMap.clone(prop.typeStructure);
            const setter = new SetAccessorDeclarationImpl(false, prop.name, param);
            if (prop.docs && !toGetter) {
                setter.docs.push(...StructureClassesMap.cloneArray(prop.docs));
            }
            setter.leadingTrivia.push(...prop.leadingTrivia);
            setter.trailingTrivia.push(...prop.trailingTrivia);
            if (prop.hasQuestionToken && param.typeStructure) {
                param.typeStructure = _a$1.#getUnionWithUndefined(param.typeStructure);
            }
            this.addMembers([setter]);
        }
        this.delete(_a$1.keyFromMember(prop));
    }
    static #getUnionWithUndefined(typeStructure) {
        if (typeStructure.kind !== TypeStructureKind.Union) {
            typeStructure = new UnionTypeStructureImpl([typeStructure]);
        }
        const undefType = LiteralTypeStructureImpl.get("undefined");
        if (typeStructure.childTypes.includes(undefType) === false)
            typeStructure.childTypes.push(undefType);
        return typeStructure;
    }
    /**
     * A typed call to `this.get()` for a given kind.
     * @param kind - the structure kind.
     * @param name - the key to get.
     * @returns - the type member, as the right type, or undefined if the wrong type.
     *
     * @see `TypeMembersMap::keyFromName`
     */
    getAsKind(kind, name) {
        const key = _a$1.keyFromName(kind, name);
        const rv = this.get(key);
        if (rv?.kind === kind)
            return rv;
        return undefined;
    }
    /**
     * Move type members from this map to an interface or type literal, and clear this map.
     *
     * @param owner - the target interface or type literal declaration.
     */
    moveMembersToType(owner) {
        this.forEach((member) => this.#moveMemberToOwner(owner, member));
        this.clear();
    }
    #moveMemberToOwner(owner, member) {
        switch (member.kind) {
            case StructureKind.CallSignature:
                owner.callSignatures.push(member);
                return;
            case StructureKind.ConstructSignature:
                owner.constructSignatures.push(member);
                return;
            case StructureKind.GetAccessor:
                owner.getAccessors.push(member);
                return;
            case StructureKind.IndexSignature:
                owner.indexSignatures.push(member);
                return;
            case StructureKind.MethodSignature:
                owner.methods.push(member);
                return;
            case StructureKind.PropertySignature:
                owner.properties.push(member);
                return;
            case StructureKind.SetAccessor:
                owner.setAccessors.push(member);
                return;
            default:
                throw new Error("unreachable");
        }
    }
    /**
     * Replace an index signature with other methods/properties matching the signature's return type.
     *
     * It is up to you to ensure the names match the key type of the index signature.
     *
     * @param signature - the signature (which must be a member of this) to resolve.
     * @param names - the names to replace the signature's key with.
     */
    resolveIndexSignature(signature, names) {
        const indexKey = _a$1.keyFromMember(signature);
        if (!this.has(indexKey))
            throw new Error("index signature is not part of this");
        if (typeof signature.returnTypeStructure === "object" &&
            signature.returnTypeStructure?.kind === TypeStructureKind.Function &&
            !signature.isReadonly) {
            return this.#resolveIndexSignatureToMethods(signature, names, indexKey);
        }
        return this.#resolveIndexSignatureToProperties(signature, names, indexKey);
    }
    #resolveIndexSignatureToMethods(signature, names, indexKey) {
        const baseMethodSignature = new MethodSignatureImpl("");
        const { returnTypeStructure } = signature;
        assert(returnTypeStructure instanceof FunctionTypeStructureImpl, "how'd we get here?");
        returnTypeStructure.typeParameters.forEach((typeParam) => {
            baseMethodSignature.typeParameters.push(typeParam);
        });
        returnTypeStructure.parameters.forEach((param) => {
            baseMethodSignature.parameters.push(_a$1.#convertParameterFromTypeToImpl(param));
        });
        if (returnTypeStructure.restParameter) {
            const restParameter = _a$1.#convertParameterFromTypeToImpl(returnTypeStructure.restParameter);
            restParameter.isRestParameter = true;
            baseMethodSignature.parameters.push(restParameter);
        }
        if (returnTypeStructure.returnType)
            baseMethodSignature.returnTypeStructure = returnTypeStructure.returnType;
        const addedMembers = [];
        names.forEach((name) => {
            const methodSignature = MethodSignatureImpl.clone(baseMethodSignature);
            methodSignature.name = name;
            addedMembers.push(methodSignature);
        });
        this.addMembers(addedMembers);
        this.delete(indexKey);
        return addedMembers;
    }
    #resolveIndexSignatureToProperties(signature, names, indexKey) {
        const baseProp = new PropertySignatureImpl("");
        if (signature.isReadonly)
            baseProp.isReadonly = true;
        if (signature.returnTypeStructure)
            baseProp.typeStructure = signature.returnTypeStructure;
        const addedMembers = [];
        names.forEach((name) => {
            const prop = PropertySignatureImpl.clone(baseProp);
            prop.name = name;
            addedMembers.push(prop);
        });
        this.addMembers(addedMembers);
        this.delete(indexKey);
        return addedMembers;
    }
    toJSON() {
        return Array.from(this.values());
    }
}
_a$1 = TypeMembersMap;

var _a;
/**
 * Bitwise flags to enable statement getter traps.
 */
var ClassSupportsStatementsFlags;
(function (ClassSupportsStatementsFlags) {
    /** The initial value of a property.*/
    ClassSupportsStatementsFlags[ClassSupportsStatementsFlags["PropertyInitializer"] = 1] = "PropertyInitializer";
    /** Values for a class getter or class setter to mirror. */
    ClassSupportsStatementsFlags[ClassSupportsStatementsFlags["AccessorMirror"] = 2] = "AccessorMirror";
    /** Statements starting a statement purpose block. */
    ClassSupportsStatementsFlags[ClassSupportsStatementsFlags["HeadStatements"] = 4] = "HeadStatements";
    /** Statements in a purpose block for a given property and class member. */
    ClassSupportsStatementsFlags[ClassSupportsStatementsFlags["BodyStatements"] = 8] = "BodyStatements";
    /** Statements closing a statement purpose block. */
    ClassSupportsStatementsFlags[ClassSupportsStatementsFlags["TailStatements"] = 16] = "TailStatements";
    /** Statements starting a statement purpose block for the constructor. */
    ClassSupportsStatementsFlags[ClassSupportsStatementsFlags["ConstructorHeadStatements"] = 32] = "ConstructorHeadStatements";
    /** Statements in a purpose block for a given property on the constructor. */
    ClassSupportsStatementsFlags[ClassSupportsStatementsFlags["ConstructorBodyStatements"] = 64] = "ConstructorBodyStatements";
    /** Statements closing a statement purpose block for the constructor. */
    ClassSupportsStatementsFlags[ClassSupportsStatementsFlags["ConstructorTailStatements"] = 128] = "ConstructorTailStatements";
})(ClassSupportsStatementsFlags || (ClassSupportsStatementsFlags = {}));
/** Convert type members to a class members map, including statements. */
class MemberedTypeToClass {
    static #compareKeys(a, b) {
        if (a.isGroupStatic && !b.isGroupStatic)
            return -1;
        if (b.isGroupStatic && !a.isGroupStatic)
            return 1;
        let result = a.statementGroupKey.localeCompare(b.statementGroupKey);
        if (result)
            return result;
        if (a.isFieldStatic && !b.isFieldStatic)
            return -1;
        if (b.isFieldStatic && !a.isFieldStatic)
            return 1;
        result = ClassFieldStatementsMap.fieldComparator(a.fieldKey, b.fieldKey);
        return result;
    }
    static #supportsFlagsNumbers;
    static {
        this.#supportsFlagsNumbers = Array.from(Object.values(ClassSupportsStatementsFlags)).filter((n) => typeof n === "number");
    }
    static #getFlagForFieldAndGroup(formattedFieldName, formattedGroupName) {
        let flag;
        switch (formattedFieldName) {
            case ClassFieldStatementsMap.FIELD_HEAD_SUPER_CALL:
                if (formattedGroupName === "constructor")
                    flag = ClassSupportsStatementsFlags.ConstructorHeadStatements;
                else
                    flag = ClassSupportsStatementsFlags.HeadStatements;
                break;
            case ClassFieldStatementsMap.FIELD_TAIL_FINAL_RETURN:
                if (formattedGroupName === "constructor")
                    flag = ClassSupportsStatementsFlags.ConstructorTailStatements;
                else
                    flag = ClassSupportsStatementsFlags.TailStatements;
                break;
            default:
                if (formattedGroupName === "constructor")
                    flag = ClassSupportsStatementsFlags.ConstructorBodyStatements;
                else
                    flag = ClassSupportsStatementsFlags.BodyStatements;
        }
        return flag;
    }
    static #validateStatementsGetter(getter) {
        const errors = [];
        let validFlagFound = false;
        if (this.#validateStatementsGetterByFlag(getter, ClassSupportsStatementsFlags.PropertyInitializer, "filterPropertyInitializer", "getPropertyInitializer", errors))
            validFlagFound = true;
        if (this.#validateStatementsGetterByFlag(getter, ClassSupportsStatementsFlags.AccessorMirror, "filterAccessorMirror", "getAccessorMirror", errors))
            validFlagFound = true;
        if (this.#validateStatementsGetterByFlag(getter, ClassSupportsStatementsFlags.HeadStatements, "filterHeadStatements", "getHeadStatements", errors))
            validFlagFound = true;
        if (this.#validateStatementsGetterByFlag(getter, ClassSupportsStatementsFlags.BodyStatements, "filterBodyStatements", "getBodyStatements", errors))
            validFlagFound = true;
        if (this.#validateStatementsGetterByFlag(getter, ClassSupportsStatementsFlags.TailStatements, "filterTailStatements", "getTailStatements", errors))
            validFlagFound = true;
        if (this.#validateStatementsGetterByFlag(getter, ClassSupportsStatementsFlags.ConstructorHeadStatements, "filterCtorHeadStatements", "getCtorHeadStatements", errors))
            validFlagFound = true;
        if (this.#validateStatementsGetterByFlag(getter, ClassSupportsStatementsFlags.ConstructorBodyStatements, "filterCtorBodyStatements", "getCtorBodyStatements", errors))
            validFlagFound = true;
        if (this.#validateStatementsGetterByFlag(getter, ClassSupportsStatementsFlags.ConstructorTailStatements, "filterCtorTailStatements", "getCtorTailStatements", errors))
            validFlagFound = true;
        if (!validFlagFound) {
            errors.push(new Error("statements getter's supportsStatementsFlag property is invalid: " +
                getter.keyword));
        }
        return errors;
    }
    static #validateStatementsGetterByFlag(getter, flag, filterName, getterName, errors) {
        if (getter.supportsStatementsFlags & flag) {
            if (!getter[filterName]) {
                errors.push(new Error(`statements getter is missing ${filterName}: ${getter.keyword}`));
            }
            if (!getter[getterName]) {
                errors.push(new Error(`statements getter is missing ${getterName}: ${getter.keyword}`));
            }
            return true;
        }
        return false;
    }
    #aggregateStaticTypesMap = new TypeMembersMap();
    #aggregateTypeMembersMap = new TypeMembersMap();
    #classMemberToTypeMemberMap = new WeakMap();
    #memberKeyToClassMember = new Map();
    #classMembersMap;
    #classFieldStatementsByPurpose = new Map();
    #classConstructor = new ConstructorDeclarationImpl();
    #indexSignatureResolver;
    #isAbstractCallback;
    #isAsyncCallback;
    #isGeneratorCallback;
    #scopeCallback;
    #insertedMemberKeys = [];
    #statementsGettersBySupportFlag = new Map();
    #statementsGettersToPriorityAndPositionMap = new Map();
    #statementKeysBySupportFlag = new Map();
    #requireNotStarted() {
        if (this.#classMembersMap)
            throw new Error("You have already called buildClassDeclaration()");
    }
    /** The class constructor's current parameters list. */
    get constructorParameters() {
        return this.#classConstructor.parameters;
    }
    /**
     * An interface to get names which match an index signature's key name.
     */
    get indexSignatureResolver() {
        return this.#indexSignatureResolver;
    }
    set indexSignatureResolver(value) {
        this.#requireNotStarted();
        this.#indexSignatureResolver = value;
    }
    get isAbstractCallback() {
        return this.#isAbstractCallback;
    }
    set isAbstractCallback(value) {
        this.#requireNotStarted();
        this.#isAbstractCallback = value;
    }
    get isAsyncCallback() {
        return this.#isAsyncCallback;
    }
    set isAsyncCallback(value) {
        this.#requireNotStarted();
        this.#isAsyncCallback = value;
    }
    get isGeneratorCallback() {
        return this.#isGeneratorCallback;
    }
    set isGeneratorCallback(value) {
        this.#requireNotStarted();
        this.#isGeneratorCallback = value;
    }
    get scopeCallback() {
        return this.#scopeCallback;
    }
    set scopeCallback(value) {
        this.#requireNotStarted();
        this.#scopeCallback = value;
    }
    //#region type members
    /**
     * Get the current type members in our cache.
     *
     * @internal This is for debugging and testing purposes only.
     */
    getCurrentTypeMembers(isStatic) {
        return Array.from(isStatic
            ? this.#aggregateStaticTypesMap.values()
            : this.#aggregateTypeMembersMap.values());
    }
    /**
     * Define a class member for a given type member (constructor, property, method, getter, setter).
     * @param isStatic - true if the class member is static.
     * @param member - the type member to convert to a class member.
     */
    addTypeMember(isStatic, member) {
        this.#requireNotStarted();
        const typeMembersMap = new TypeMembersMap([
            [TypeMembersMap.keyFromMember(member), member],
        ]);
        const temporaryTypeMembers = new TypeMembersMap();
        this.#importFromTypeMembers(isStatic, typeMembersMap, temporaryTypeMembers);
        this.#adoptTypeMembers(isStatic, temporaryTypeMembers);
    }
    /**
     * Define class members for a map of given type members (constructor, property, method, getter, setter).
     * @param isStatic - true if the class members are static.
     * @param membersMap - the type members map for conversion to class members.
     */
    importFromTypeMembersMap(isStatic, membersMap) {
        this.#requireNotStarted();
        const temporaryTypeMembers = new TypeMembersMap();
        this.#importFromTypeMembers(isStatic, membersMap, temporaryTypeMembers);
        this.#adoptTypeMembers(isStatic, temporaryTypeMembers);
    }
    /**
     * Define class members for a membered object type or interface.
     * @param isStatic - true if the class members are static.
     * @param membered - the interface or membered object type.
     */
    importFromMemberedType(isStatic, membered) {
        return this.importFromTypeMembersMap(isStatic, TypeMembersMap.fromMemberedObject(membered));
    }
    #importFromTypeMembers(isStatic, membersMap, temporaryTypeMembers) {
        for (const member of membersMap.values()) {
            this.#validateTypeMember(isStatic, member, temporaryTypeMembers);
        }
    }
    #validateTypeMember(isStatic, member, temporaryTypeMembers) {
        switch (member.kind) {
            case StructureKind.CallSignature:
                throw new Error("Call signatures are not allowed");
            case StructureKind.ConstructSignature:
                throw new Error("Construct signatures are not allowed");
            case StructureKind.IndexSignature: {
                if (isStatic) {
                    //TODO: rethink this.  Maybe this is doable via a `satisfies` statement.
                    throw new Error("index signatures cannot be static");
                }
                if (!this.#indexSignatureResolver) {
                    throw new Error("Index signature found, but no index signature resolver is available");
                }
                const names = this.#indexSignatureResolver.resolveIndexSignature(member);
                names.forEach((name) => {
                    if (this.#aggregateTypeMembersMap.has(name) ||
                        temporaryTypeMembers.has(name)) {
                        throw new Error(`Index signature resolver requested the name "${name}", but this field already exists.`);
                    }
                });
                temporaryTypeMembers.addMembers([member]);
                const newMembers = temporaryTypeMembers.resolveIndexSignature(member, names);
                newMembers.forEach((newMember) => temporaryTypeMembers.delete(TypeMembersMap.keyFromMember(newMember)));
                newMembers.forEach((newMember) => this.#validateTypeMember(isStatic, newMember, temporaryTypeMembers));
                return;
            }
            default: {
                const key = TypeMembersMap.keyFromMember(member);
                const aggregateMembers = isStatic
                    ? this.#aggregateStaticTypesMap
                    : this.#aggregateTypeMembersMap;
                if (aggregateMembers.has(key)) {
                    throw new Error(`You already have a class member with the key "${key}".`);
                }
                if (temporaryTypeMembers.has(key)) {
                    throw new Error(`You already have a class member with the key "${key}", possibly through an index signature resolution.`);
                }
                temporaryTypeMembers.addMembers([member]);
            }
        }
    }
    #adoptTypeMembers(isStatic, temporaryTypeMembers) {
        const map = isStatic
            ? this.#aggregateStaticTypesMap
            : this.#aggregateTypeMembersMap;
        map.addMembers(Array.from(temporaryTypeMembers.values()));
    }
    //#endregion type members
    //#region build the class members map
    /**
     * Convert cached type members to a ClassMembersMap, complete with statements.
     */
    buildClassMembersMap() {
        this.#requireNotStarted();
        this.#classMembersMap = new ClassMembersMap();
        const members = this.#addClassMembersToMap();
        this.#sortStatementGetters();
        this.#buildKeyClasses(members);
        const errors = this.#buildStatements();
        if (errors.length)
            throw new AggregateError(errors);
        this.#classMembersMap.moveStatementsToMembers(Array.from(this.#classFieldStatementsByPurpose.values()));
        if (this.#classConstructor.statements.length === 0) {
            this.#classMembersMap.delete(ClassMembersMap.keyFromMember(this.#classConstructor));
        }
        return this.#classMembersMap;
    }
    #addClassMembersToMap() {
        const staticTypeMembers = Array.from(this.#aggregateStaticTypesMap.values());
        const typeMembers = Array.from(this.#aggregateTypeMembersMap.values());
        const staticMembers = ClassMembersMap.convertTypeMembers(true, staticTypeMembers, this.#classMemberToTypeMemberMap);
        const classMembers = ClassMembersMap.convertTypeMembers(false, typeMembers, this.#classMemberToTypeMemberMap);
        const members = [
            ...staticMembers,
            this.#classConstructor,
            ...classMembers,
        ];
        this.#classMembersMap.addMembers(members);
        if (this.#isAbstractCallback) {
            classMembers.forEach((member) => {
                member.isAbstract = this.#isAbstractCallback.isAbstract(member.kind, member.name);
            });
        }
        if (this.#scopeCallback) {
            members.forEach((member) => {
                const [isStatic, name] = member.kind === StructureKind.Constructor
                    ? [false, "constructor"]
                    : [member.isStatic, member.name];
                member.scope = this.#scopeCallback.getScope(isStatic, member.kind, name);
            });
        }
        if (this.#isAsyncCallback ?? this.#isGeneratorCallback) {
            const methods = members.filter((member) => member.kind === StructureKind.Method);
            methods.forEach((method) => {
                if (this.#isAsyncCallback) {
                    method.isAsync = this.#isAsyncCallback.isAsync(method.isStatic, method.name);
                }
                if (this.#isGeneratorCallback) {
                    method.isGenerator = this.#isGeneratorCallback.isGenerator(method.isStatic, method.name);
                }
            });
        }
        return members;
    }
    //#endregion build the class members map
    //#region statement management
    /**
     * Define a statement purpose group for the target class.
     *
     * @param purposeKey - The purpose of the statmeent group (validation, preconditions, body, postconditions, etc.)
     * @param isBlockStatement - true if the statement block should be enclosed in curly braces.
     * @param regionName - an optional #region / #endregion comment name.
     *
     * Call this in the order of statement purpose groups you intend.
     */
    defineStatementsByPurpose(purposeKey, isBlockStatement, regionName) {
        this.#requireNotStarted();
        if (this.#classFieldStatementsByPurpose.has(purposeKey))
            throw new Error("You have already defined a statements purpose with the key: " +
                purposeKey);
        const statementsMap = new ClassFieldStatementsMap();
        this.#classFieldStatementsByPurpose.set(purposeKey, statementsMap);
        statementsMap.purposeKey = purposeKey;
        statementsMap.isBlockStatement = isBlockStatement;
        if (regionName) {
            statementsMap.regionName = regionName;
        }
    }
    /**
     * Add statement getters to this.
     *
     * @param priority - a number indicating the priority of the getters (lower numbers beat higher numbers).
     * @param statementGetters - the statement getters to insert.
     */
    addStatementGetters(priority, statementGetters) {
        const knownGetters = [];
        const invalidGetterErrors = [];
        for (const getter of statementGetters) {
            if (this.#statementsGettersToPriorityAndPositionMap.has(getter))
                knownGetters.push(getter.keyword);
            else
                invalidGetterErrors.push(..._a.#validateStatementsGetter(getter));
        }
        if (knownGetters.length > 0) {
            invalidGetterErrors.unshift(new Error("The following getters are already known: " + knownGetters.join(", ")));
        }
        if (invalidGetterErrors.length > 0) {
            throw new AggregateError(invalidGetterErrors);
        }
        for (const getter of statementGetters) {
            this.#statementsGettersToPriorityAndPositionMap.set(getter, [
                priority,
                this.#statementsGettersToPriorityAndPositionMap.size,
            ]);
            for (const flag of _a.#supportsFlagsNumbers) {
                if (flag & getter.supportsStatementsFlags) {
                    let getterArray = this.#statementsGettersBySupportFlag.get(flag);
                    if (!getterArray) {
                        getterArray = [];
                        this.#statementsGettersBySupportFlag.set(flag, getterArray);
                    }
                    getterArray.push(getter);
                }
            }
        }
    }
    #sortStatementGetters() {
        const comparator = this.#compareStatementGetters.bind(this);
        for (const getterArray of this.#statementsGettersBySupportFlag.values()) {
            getterArray.sort(comparator);
        }
    }
    #compareStatementGetters(a, b) {
        const [aPriority, aPosition] = this.#statementsGettersToPriorityAndPositionMap.get(a);
        const [bPriority, bPosition] = this.#statementsGettersToPriorityAndPositionMap.get(b);
        return aPriority - bPriority || aPosition - bPosition;
    }
    //#endregion statement management
    //#region statement key management
    #buildKeyClasses(members) {
        const keyClassMap = new Map();
        const purposeKeys = Array.from(this.#classFieldStatementsByPurpose.keys());
        const membersByKind = this.#sortMembersByKind(members);
        membersByKind.properties.forEach((property) => this.#addPropertyInitializerKeys(keyClassMap, purposeKeys, property));
        let propertyNames = [
            ClassFieldStatementsMap.FIELD_HEAD_SUPER_CALL,
            ...membersByKind.properties.map((property) => ClassMembersMap.keyFromMember(property)),
            ClassFieldStatementsMap.FIELD_TAIL_FINAL_RETURN,
        ];
        propertyNames = Array.from(new Set(propertyNames));
        this.#addStatementKeysForMethodOrCtor(this.#classConstructor, keyClassMap, purposeKeys, propertyNames);
        membersByKind.methods.forEach((method) => this.#addStatementKeysForMethodOrCtor(method, keyClassMap, purposeKeys, propertyNames));
        membersByKind.getAccessors.forEach((getter) => {
            this.#addAccessorInitializerKey(getter, keyClassMap, purposeKeys);
            this.#addStatementKeysForAccessor(getter, keyClassMap, purposeKeys, propertyNames);
        });
        membersByKind.setAccessors.forEach((setter) => {
            this.#addAccessorInitializerKey(setter, keyClassMap, purposeKeys);
            this.#addStatementKeysForAccessor(setter, keyClassMap, purposeKeys, propertyNames);
        });
        this.#insertedMemberKeys.forEach((addedKey) => this.#applyInsertedKeys(addedKey, keyClassMap, purposeKeys));
        const result = Array.from(keyClassMap.values());
        result.sort(_a.#compareKeys);
        return result;
    }
    /**
     * Add member keys for a field and a group.
     * @param isFieldStatic - true if the field is static.
     * @param fieldType - the field signature.
     * @param isGroupStatic - true if the group is static (false for constructors)
     * @param groupType - the group signature, or "constructor" for the constructor I generate.
     */
    insertMemberKey(isFieldStatic, fieldType, isGroupStatic, groupType) {
        this.#insertedMemberKeys.push({
            isFieldStatic,
            fieldType,
            isGroupStatic,
            groupType,
        });
    }
    #sortMembersByKind(members) {
        const membersByKind = {
            ctors: [],
            getAccessors: [],
            methods: [],
            properties: [],
            setAccessors: [],
        };
        members.forEach((member) => {
            switch (member.kind) {
                case StructureKind.Constructor:
                    membersByKind.ctors.push(member);
                    return;
                case StructureKind.GetAccessor:
                    membersByKind.getAccessors.push(member);
                    return;
                case StructureKind.Method:
                    membersByKind.methods.push(member);
                    return;
                case StructureKind.Property:
                    membersByKind.properties.push(member);
                    return;
                case StructureKind.SetAccessor:
                    membersByKind.setAccessors.push(member);
                    return;
                default:
                    assert(false, "not reachable");
            }
        });
        return membersByKind;
    }
    #addPropertyInitializerKeys(keyClassMap, purposeKeys, property) {
        if (property.isAbstract)
            return;
        const [formattedFieldName, formattedGroupName] = ClassFieldStatementsMap.normalizeKeys(ClassMembersMap.keyFromMember(property), ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY);
        if (!this.#memberKeyToClassMember.has(formattedFieldName))
            this.#memberKeyToClassMember.set(formattedFieldName, property);
        for (const purposeKey of purposeKeys) {
            this.#addKeyClass(ClassSupportsStatementsFlags.PropertyInitializer, formattedFieldName, formattedGroupName, purposeKey, keyClassMap);
        }
    }
    #addStatementKeysForMethodOrCtor(methodOrCtor, keyClassMap, purposeKeys, propertyNames) {
        if (methodOrCtor.kind === StructureKind.Method && methodOrCtor.isAbstract)
            return;
        const groupName = ClassMembersMap.keyFromMember(methodOrCtor);
        if (!this.#memberKeyToClassMember.has(groupName))
            this.#memberKeyToClassMember.set(groupName, methodOrCtor);
        for (const fieldName of propertyNames) {
            const [formattedFieldName, formattedGroupName] = ClassFieldStatementsMap.normalizeKeys(fieldName, groupName);
            const flag = _a.#getFlagForFieldAndGroup(formattedFieldName, formattedGroupName);
            for (const purposeKey of purposeKeys) {
                this.#addKeyClass(flag, formattedFieldName, formattedGroupName, purposeKey, keyClassMap);
            }
        }
    }
    #addAccessorInitializerKey(accessor, keyClassMap, purposeKeys) {
        if (accessor.isAbstract)
            return;
        const accessorName = ClassMembersMap.keyFromMember(accessor).replace(/\b[gs]et /, "");
        if (!this.#memberKeyToClassMember.has(accessorName))
            this.#memberKeyToClassMember.set(accessorName, accessor);
        purposeKeys.forEach((purposeKey) => this.#addKeyClass(ClassSupportsStatementsFlags.AccessorMirror, accessorName, ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY, purposeKey, keyClassMap));
    }
    #addStatementKeysForAccessor(accessor, keyClassMap, purposeKeys, propertyNames) {
        if (accessor.isAbstract)
            return;
        const accessorName = ClassMembersMap.keyFromMember(accessor);
        if (!this.#memberKeyToClassMember.has(accessorName))
            this.#memberKeyToClassMember.set(accessorName, accessor);
        for (const propertyName of propertyNames) {
            const flag = _a.#getFlagForFieldAndGroup(propertyName, accessorName);
            for (const purposeKey of purposeKeys) {
                this.#addKeyClass(flag, propertyName, accessorName, purposeKey, keyClassMap);
            }
        }
    }
    #applyInsertedKeys(addedKey, keyClassMap, purposeKeys) {
        let fieldName = TypeMembersMap.keyFromName(addedKey.fieldType.kind, addedKey.fieldType.name);
        if (addedKey.isFieldStatic)
            fieldName = "static " + fieldName;
        let groupName = "constructor";
        if (addedKey.groupType !== "constructor" &&
            addedKey.groupType !==
                ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY) {
            groupName = TypeMembersMap.keyFromName(addedKey.groupType.kind, addedKey.groupType.name);
            if (addedKey.isGroupStatic) {
                groupName = "static " + groupName;
            }
        }
        const [formattedFieldName, formattedGroupName] = ClassFieldStatementsMap.normalizeKeys(fieldName, groupName);
        const flag = _a.#getFlagForFieldAndGroup(formattedFieldName, formattedGroupName);
        for (const purposeKey of purposeKeys) {
            this.#addKeyClass(flag, formattedFieldName, formattedGroupName, purposeKey, keyClassMap);
        }
    }
    #addKeyClass(supportsStatementsFlag, fieldName, groupName, purposeKey, keyClassMap) {
        const compositeKey = JSON.stringify({ fieldName, groupName, purposeKey });
        if (keyClassMap.has(compositeKey))
            return;
        const fieldClassMember = this.#memberKeyToClassMember.get(fieldName);
        const groupClassMember = this.#memberKeyToClassMember.get(groupName);
        const fieldTypeMember = fieldClassMember
            ? this.#classMemberToTypeMemberMap.get(fieldClassMember)
            : undefined;
        const groupTypeMember = groupClassMember
            ? this.#classMemberToTypeMemberMap.get(groupClassMember)
            : undefined;
        const isFieldStatic = fieldClassMember && fieldClassMember.kind !== StructureKind.Constructor
            ? fieldClassMember.isStatic
            : false;
        const isGroupStatic = groupClassMember && groupClassMember.kind !== StructureKind.Constructor
            ? groupClassMember.isStatic
            : false;
        const key = new MemberedStatementsKeyClass(fieldName, groupName, purposeKey, fieldTypeMember ? [isFieldStatic, fieldTypeMember] : undefined, groupTypeMember ? [isGroupStatic, groupTypeMember] : undefined);
        keyClassMap.set(compositeKey, key);
        let keyArray = this.#statementKeysBySupportFlag.get(supportsStatementsFlag);
        if (!keyArray) {
            keyArray = [];
            this.#statementKeysBySupportFlag.set(supportsStatementsFlag, keyArray);
        }
        keyArray.push(key);
    }
    //#endregion statement key management
    //#region get the statements!
    #buildStatements() {
        return [
            ...this.#buildPropertyInitializerStatements(),
            ...this.#buildAccessorMirrorStatements(),
            ...this.#buildHeadStatements(),
            ...this.#buildBodyStatements(),
            ...this.#buildTailStatements(),
            ...this.#buildCtorHeadStatements(),
            ...this.#buildCtorBodyStatements(),
            ...this.#buildCtorTailStatements(),
        ];
    }
    #buildPropertyInitializerStatements() {
        const getters = this.#statementsGettersBySupportFlag.get(ClassSupportsStatementsFlags.PropertyInitializer) ?? [];
        if (getters.length === 0) {
            return [];
        }
        const keys = this.#statementKeysBySupportFlag.get(ClassSupportsStatementsFlags.PropertyInitializer) ?? [];
        const errors = [];
        keys.forEach((key) => {
            for (const getter of getters) {
                try {
                    if (getter.filterPropertyInitializer(key) === false)
                        continue;
                    const statement = getter.getPropertyInitializer(key);
                    if (statement)
                        this.#addStatementsToMap(key, [statement]);
                    break;
                }
                catch (ex) {
                    errors.push(ex);
                }
            }
        });
        return errors;
    }
    #buildAccessorMirrorStatements() {
        const getters = this.#statementsGettersBySupportFlag.get(ClassSupportsStatementsFlags.AccessorMirror) ?? [];
        if (getters.length === 0) {
            return [];
        }
        const keys = this.#statementKeysBySupportFlag.get(ClassSupportsStatementsFlags.AccessorMirror) ?? [];
        const errors = [];
        keys.forEach((key) => {
            for (const getter of getters) {
                try {
                    if (getter.filterAccessorMirror(key) === false)
                        continue;
                    const statement = getter.getAccessorMirror(key);
                    if (statement)
                        this.#addStatementsToMap(key, [statement]);
                    break;
                }
                catch (ex) {
                    errors.push(ex);
                }
            }
        });
        return errors;
    }
    #buildHeadStatements() {
        return this.#buildStatementsForFlag(ClassSupportsStatementsFlags.HeadStatements, "filterHeadStatements", "getHeadStatements");
    }
    #buildBodyStatements() {
        return this.#buildStatementsForFlag(ClassSupportsStatementsFlags.BodyStatements, "filterBodyStatements", "getBodyStatements");
    }
    #buildTailStatements() {
        return this.#buildStatementsForFlag(ClassSupportsStatementsFlags.TailStatements, "filterTailStatements", "getTailStatements");
    }
    #buildCtorHeadStatements() {
        return this.#buildStatementsForFlag(ClassSupportsStatementsFlags.ConstructorHeadStatements, "filterCtorHeadStatements", "getCtorHeadStatements");
    }
    #buildCtorBodyStatements() {
        return this.#buildStatementsForFlag(ClassSupportsStatementsFlags.ConstructorBodyStatements, "filterCtorBodyStatements", "getCtorBodyStatements");
    }
    #buildCtorTailStatements() {
        return this.#buildStatementsForFlag(ClassSupportsStatementsFlags.ConstructorTailStatements, "filterCtorTailStatements", "getCtorTailStatements");
    }
    #buildStatementsForFlag(flag, filterName, getterName) {
        const getters = this.#statementsGettersBySupportFlag.get(flag) ?? [];
        if (getters.length === 0) {
            return [];
        }
        const keys = this.#statementKeysBySupportFlag.get(flag) ?? [];
        const errors = [];
        for (const key of keys) {
            for (const getter of getters) {
                try {
                    if (getter[filterName](key) === false)
                        continue;
                    const statements = getter[getterName](key);
                    if (statements.length > 0)
                        this.#addStatementsToMap(key, statements);
                    break;
                }
                catch (ex) {
                    errors.push(ex);
                }
            }
        }
        return errors;
    }
    #addStatementsToMap(keyClass, statementsArray) {
        const statementsMap = this.#classFieldStatementsByPurpose.get(keyClass.purpose);
        statementsMap.set(keyClass.fieldKey, keyClass.statementGroupKey, statementsArray.slice());
    }
}
_a = MemberedTypeToClass;

export { ArrayTypeStructureImpl, BlockStatementImpl, CallSignatureDeclarationImpl, ClassDeclarationImpl, ClassFieldStatementsMap, ClassMembersMap, ClassStaticBlockDeclarationImpl, ClassSupportsStatementsFlags, ConditionalTypeStructureImpl, ConstructSignatureDeclarationImpl, ConstructorDeclarationImpl, ConstructorDeclarationOverloadImpl, DecoratorImpl, EnumDeclarationImpl, EnumMemberImpl, ExportAssignmentImpl, ExportDeclarationImpl, ExportManager, ExportSpecifierImpl, ExpressionStructureKind, FunctionDeclarationImpl, FunctionDeclarationOverloadImpl, FunctionTypeStructureImpl, FunctionWriterStyle, GetAccessorDeclarationImpl, ImportAttributeImpl, ImportDeclarationImpl, ImportManager, ImportSpecifierImpl, ImportTypeStructureImpl, IndexSignatureDeclarationImpl, IndexedAccessTypeStructureImpl, InferTypeStructureImpl, InterfaceDeclarationImpl, IntersectionTypeStructureImpl, JSDocImpl, JSDocTagImpl, JsxAttributeImpl, JsxElementImpl, JsxSelfClosingElementImpl, JsxSpreadAttributeImpl, KeywordStatementEnum, KeywordStatementImpl, LiteralExpressionImpl, LiteralTypeStructureImpl, MappedTypeStructureImpl, MemberedObjectTypeStructureImpl, MemberedTypeToClass, MethodDeclarationImpl, MethodDeclarationOverloadImpl, MethodSignatureImpl, ModuleDeclarationImpl, NamedTupleMemberTypeStructureImpl, NumberTypeStructureImpl, OptionalTypeStructureImpl, ParameterDeclarationImpl, ParameterTypeStructureImpl, ParenthesesTypeStructureImpl, PrefixOperatorsTypeStructureImpl, PropertyAssignmentImpl, PropertyDeclarationImpl, PropertySignatureImpl, QualifiedNameExpressionImpl, QualifiedNameTypeStructureImpl, SetAccessorDeclarationImpl, ShorthandPropertyAssignmentImpl, SourceFileImpl, SpreadAssignmentImpl, StatementStructureKind, StringTypeStructureImpl, TemplateLiteralTypeStructureImpl, TupleTypeStructureImpl, TypeAliasDeclarationImpl, TypeArgumentedTypeStructureImpl, TypeMembersMap, TypeParameterDeclarationImpl, TypePredicateTypeStructureImpl, TypeStructureKind, UnionTypeStructureImpl, UnknownStringExpressionImpl, UnknownStringStatementImpl, UnknownWriterStatementImpl, VariableDeclarationImpl, VariableStatementImpl, VoidNodeToStructureConsole, WriterTypeStructureImpl, forEachAugmentedStructureChild, getAugmentedStructure, isClassMemberStructure, isExpressionStructure, isJsxStructure, isObjectLiteralExpressionPropertyStructure, isStatementStructure, isStatementedStructure, isTSMorphStatementedStructure, isTypeElementMemberStructure, parseLiteralType };
